import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';

export interface StoredDemoClass {
  id: number;
  title: string;
  course: string;
  subject?: string;
  faculty_name?: string;
  video_url: string;
  duration?: string;
  description?: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

function getDataFilePath(): string {
  // If running inside frontend directory
  const frontendDataDir = path.join(process.cwd(), 'src/data');
  if (fs.existsSync(frontendDataDir) || process.cwd().endsWith('/frontend')) {
    return path.join(frontendDataDir, 'demo_classes.json');
  }
  // If running from workspace root
  const rootFrontendDataDir = path.join(process.cwd(), 'frontend/src/data');
  return path.join(rootFrontendDataDir, 'demo_classes.json');
}

function getSqliteFilePath(): string {
  const rootBackendSqlite = path.join(process.cwd(), 'backend/database/database.sqlite');
  if (fs.existsSync(rootBackendSqlite)) {
    return rootBackendSqlite;
  }
  const relativeBackendSqlite = path.join(process.cwd(), '../backend/database/database.sqlite');
  return relativeBackendSqlite;
}

function ensureDataFile(): StoredDemoClass[] {
  try {
    const dataFile = getDataFilePath();
    if (!fs.existsSync(dataFile)) {
      const dir = path.dirname(dataFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(dataFile, '[]', 'utf8');
      return [];
    }
    const content = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(content || '[]');
  } catch (err) {
    console.error('Error reading demo_classes.json:', err);
    return [];
  }
}

function writeDataFile(items: StoredDemoClass[]) {
  try {
    const dataFile = getDataFilePath();
    const dir = path.dirname(dataFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFile, JSON.stringify(items, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing demo_classes.json:', err);
  }
}

// Safely sync to backend/database/database.sqlite if present
function syncToSqlite(action: 'insert' | 'update' | 'delete', item: Partial<StoredDemoClass>) {
  try {
    const sqliteFile = getSqliteFilePath();
    if (!fs.existsSync(sqliteFile)) return;

    let pyScript = '';
    if (action === 'insert') {
      pyScript = `
import sqlite3, json
con = sqlite3.connect('${sqliteFile.replace(/'/g, "\\'")}')
cur = con.cursor()
data = json.loads('''${JSON.stringify(item).replace(/'/g, "\\'")}''')
cur.execute('''
  INSERT OR REPLACE INTO demo_classes (id, title, course, subject, faculty_name, video_url, duration, description, "order", is_active, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
''', (
  data.get('id'),
  data.get('title'),
  data.get('course'),
  data.get('subject'),
  data.get('faculty_name'),
  data.get('video_url'),
  data.get('duration'),
  data.get('description'),
  data.get('order', 0),
  1 if data.get('is_active', True) else 0,
  data.get('created_at'),
  data.get('updated_at')
))
con.commit()
con.close()
`;
    } else if (action === 'update') {
      pyScript = `
import sqlite3, json
con = sqlite3.connect('${sqliteFile.replace(/'/g, "\\'")}')
cur = con.cursor()
data = json.loads('''${JSON.stringify(item).replace(/'/g, "\\'")}''')
cur.execute('''
  UPDATE demo_classes SET
    title = COALESCE(?, title),
    course = COALESCE(?, course),
    subject = COALESCE(?, subject),
    faculty_name = COALESCE(?, faculty_name),
    video_url = COALESCE(?, video_url),
    duration = COALESCE(?, duration),
    description = COALESCE(?, description),
    "order" = COALESCE(?, "order"),
    is_active = COALESCE(?, is_active),
    updated_at = ?
  WHERE id = ?
''', (
  data.get('title'),
  data.get('course'),
  data.get('subject'),
  data.get('faculty_name'),
  data.get('video_url'),
  data.get('duration'),
  data.get('description'),
  data.get('order'),
  (1 if data.get('is_active') else 0) if 'is_active' in data else None,
  data.get('updated_at'),
  data.get('id')
))
con.commit()
con.close()
`;
    } else if (action === 'delete') {
      pyScript = `
import sqlite3
con = sqlite3.connect('${sqliteFile.replace(/'/g, "\\'")}')
cur = con.cursor()
cur.execute('DELETE FROM demo_classes WHERE id = ?', (${item.id},))
con.commit()
con.close()
`;
    }

    if (pyScript) {
      execFile('python3', ['-c', pyScript], (err) => {
        if (err) console.warn('SQLite sync warning:', err.message);
      });
    }
  } catch (err) {
    console.warn('SQLite sync failed:', err);
  }
}

export function getAllDemoClasses(params?: { course?: string; search?: string }): StoredDemoClass[] {
  let list = ensureDataFile();

  if (params?.course && params.course !== 'all') {
    const courseLower = params.course.toLowerCase();
    list = list.filter((c) => (c.course || '').toLowerCase().includes(courseLower));
  }

  if (params?.search && params.search.trim()) {
    const s = params.search.toLowerCase().trim();
    list = list.filter((c) =>
      (c.title || '').toLowerCase().includes(s) ||
      (c.subject || '').toLowerCase().includes(s) ||
      (c.faculty_name || '').toLowerCase().includes(s) ||
      (c.description || '').toLowerCase().includes(s)
    );
  }

  return list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getActiveDemoClasses(params?: { course?: string; search?: string }): StoredDemoClass[] {
  const all = getAllDemoClasses(params);
  return all.filter((c) => c.is_active !== false);
}

export function saveDemoClass(data: Partial<StoredDemoClass>): StoredDemoClass {
  const list = ensureDataFile();
  const maxId = list.reduce((max, item) => (item.id > max ? item.id : max), 0);
  const now = new Date().toISOString();

  const newItem: StoredDemoClass = {
    id: maxId + 1,
    title: (data.title || '').trim(),
    course: (data.course || 'CA').trim(),
    subject: data.subject?.trim() || undefined,
    faculty_name: data.faculty_name?.trim() || undefined,
    video_url: (data.video_url || '').trim(),
    duration: data.duration?.trim() || undefined,
    description: data.description?.trim() || undefined,
    order: Number(data.order) || list.length + 1,
    is_active: data.is_active ?? true,
    created_at: now,
    updated_at: now,
  };

  list.push(newItem);
  writeDataFile(list);
  syncToSqlite('insert', newItem);

  return newItem;
}

export function updateDemoClass(id: number, data: Partial<StoredDemoClass>): StoredDemoClass | null {
  const list = ensureDataFile();
  const index = list.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const current = list[index];

  const updated: StoredDemoClass = {
    ...current,
    title: data.title !== undefined ? data.title.trim() : current.title,
    course: data.course !== undefined ? data.course.trim() : current.course,
    subject: data.subject !== undefined ? data.subject.trim() : current.subject,
    faculty_name: data.faculty_name !== undefined ? data.faculty_name.trim() : current.faculty_name,
    video_url: data.video_url !== undefined ? data.video_url.trim() : current.video_url,
    duration: data.duration !== undefined ? data.duration.trim() : current.duration,
    description: data.description !== undefined ? data.description.trim() : current.description,
    order: data.order !== undefined ? Number(data.order) : current.order,
    is_active: data.is_active !== undefined ? Boolean(data.is_active) : current.is_active,
    updated_at: now,
  };

  list[index] = updated;
  writeDataFile(list);
  syncToSqlite('update', updated);

  return updated;
}

export function deleteDemoClass(id: number): boolean {
  const list = ensureDataFile();
  const filtered = list.filter((c) => c.id !== id);
  if (filtered.length === list.length) return false;

  writeDataFile(filtered);
  syncToSqlite('delete', { id });

  return true;
}
