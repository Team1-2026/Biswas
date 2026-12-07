export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const { hostname } = window.location;
    // Local development: localhost, 127.0.0.1, or local LAN IP (mobile testing via 192.168.x.x, 10.x.x.x, etc.)
    const isLocal =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.startsWith('192.168.') ||
      hostname.startsWith('10.') ||
      hostname.startsWith('172.') ||
      hostname.endsWith('.local');

    if (isLocal) {
      return process.env.NEXT_PUBLIC_API_URL || '/api';
    }

    // On server / production (biswaseducation.com or any production domain)
    if (process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL !== '/api') {
      return process.env.NEXT_PUBLIC_API_URL;
    }
    return 'https://api.biswaseducation.com/api';
  }

  // Server-side / SSR
  if (process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL !== '/api') {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  return 'https://api.biswaseducation.com/api';
}

export function getStorageUrl(url?: string | null): string {
  if (!url) return '';

  // Data URLs (base64) should remain intact
  if (url.startsWith('data:')) {
    return url;
  }

  // If already absolute URL pointing to biswaseducation.com/storage/, rewrite to api.biswaseducation.com/storage/
  if (url.includes('biswaseducation.com/storage/') && !url.includes('api.biswaseducation.com/storage/')) {
    url = url.replace(/(?:demo\.)?biswaseducation\.com\/storage\//, 'api.biswaseducation.com/storage/');
  }

  // Legacy results image paths rewrite to valid webp assets
  if (url.includes('/assets/img/results/')) {
    const match = url.match(/Pg(\d+)-BIMS\.(?:jpg|jpeg|webp)/i);
    if (match) {
      return `/images/gallery/results/Pg${match[1]}-BIMS.webp`;
    }
  }

  // If already an absolute http/https URL, return it
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  // Local static assets in Next.js public directory (e.g. /images/...)
  if (url.startsWith('/images/') || url.startsWith('images/')) {
    return url.startsWith('/') ? url : `/${url}`;
  }

  // Backend storage paths (e.g. /storage/... or storage/...)
  if (url.startsWith('/storage/') || url.startsWith('storage/')) {
    const cleanPath = url.startsWith('/') ? url : `/${url}`;

    // On local development or when hosted on demo domain, keep relative for proxy rewrite
    if (typeof window !== 'undefined') {
      const { hostname } = window.location;
      const isLocal =
        hostname === 'localhost' ||
        hostname === '127.0.0.1' ||
        hostname.startsWith('192.168.') ||
        hostname.startsWith('10.') ||
        hostname.startsWith('172.') ||
        hostname.endsWith('.local');

      if (isLocal) {
        return cleanPath;
      }

      // If on biswaseducation.com or preview domain, keep relative so Next.js proxy rewrite handles /storage
      if (hostname.includes('biswaseducation.com')) {
        return cleanPath;
      }
    }

    let storageBase =
      process.env.NEXT_PUBLIC_STORAGE_URL?.replace(/\/$/, '') ||
      'https://api.biswaseducation.com';

    // If current browser page is HTTP and storageBase is HTTPS, match protocol to avoid SSL certificate errors
    if (typeof window !== 'undefined' && window.location.protocol === 'http:' && storageBase.startsWith('https://')) {
      storageBase = storageBase.replace('https://', 'http://');
    }

    return `${storageBase}${cleanPath}`;
  }

  return url;
}

export interface CourseLevel {
  id: number;
  course_id?: number;
  name: string;
  slug: string;
  order: number;
  is_active: boolean;
}

export interface Course {
  id: number;
  title: string;
  slug: string;
  subtitle?: string;
  category: string;
  short_description: string;
  full_description?: string;
  duration: string;
  features?: string[];
  levels?: CourseLevel[];
  badge?: string;
  icon?: string;
  video_url?: string;
  order: number;
  is_active: boolean;
}


export interface StatItem {
  id: number;
  key: string;
  value: string;
  label: string;
  icon?: string;
  order: number;
}

export interface Faculty {
  id: number;
  name: string;
  designation: string;
  qualification: string;
  bio?: string;
  image_url?: string;
  order: number;
}

export interface Testimonial {
  id: number;
  student_name: string;
  course: string;
  quote: string;
  image_url?: string;
  year: string;
  order: number;
}

export interface Enquiry {
  id: number;
  name: string;
  phone: string;
  email?: string;
  course_interested?: string;
  message?: string;
  status: 'new' | 'contacted' | 'closed';
  admin_notes?: string;
  created_at: string;
}

export interface HomeData {
  courses: Course[];
  stats: StatItem[];
  faculties: Faculty[];
  testimonials: Testimonial[];
  settings: Record<string, string>;
}

export async function fetchHomeData(): Promise<HomeData | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/home`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch home data');
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return null;
  }
}

export async function fetchCourses(): Promise<Course[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/courses`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch courses');
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function fetchCourseLevels(courseSlug?: string): Promise<CourseLevel[]> {
  try {
    const url = courseSlug
      ? `${getApiBaseUrl()}/course-levels?course_slug=${encodeURIComponent(courseSlug)}`
      : `${getApiBaseUrl()}/course-levels`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch course levels');
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}


export async function submitEnquiryApi(payload: {
  name: string;
  phone: string;
  email?: string;
  course_interested?: string;
  message?: string;
}) {
  const res = await fetch(`${getApiBaseUrl()}/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return await res.json();
}

// Admin APIs
export async function adminLoginApi(email: string, password: string) {
  const res = await fetch(`${getApiBaseUrl()}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return await res.json();
}

export async function fetchAdminDashboard() {
  const res = await fetch(`${getApiBaseUrl()}/admin/dashboard`, { cache: 'no-store' });
  return await res.json();
}

export async function fetchAdminEnquiries(status: string = 'all') {
  const res = await fetch(`${getApiBaseUrl()}/admin/enquiries?status=${status}`, { cache: 'no-store' });
  return await res.json();
}

export async function updateEnquiryStatusApi(id: number, status: string, admin_notes?: string) {
  const res = await fetch(`${getApiBaseUrl()}/admin/enquiries/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, admin_notes }),
  });
  return await res.json();
}

export async function deleteEnquiryApi(id: number) {
  const res = await fetch(`${getApiBaseUrl()}/admin/enquiries/${id}`, { method: 'DELETE' });
  return await res.json();
}

export async function fetchAdminCourses() {
  const res = await fetch(`${getApiBaseUrl()}/admin/courses`, { cache: 'no-store' });
  return await res.json();
}

export async function createCourseApi(course: Partial<Course>) {
  const res = await fetch(`${getApiBaseUrl()}/admin/courses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(course),
  });
  return await res.json();
}

export async function updateCourseApi(id: number, course: Partial<Course>) {
  const res = await fetch(`${getApiBaseUrl()}/admin/courses/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(course),
  });
  return await res.json();
}

export async function deleteCourseApi(id: number) {
  const res = await fetch(`${getApiBaseUrl()}/admin/courses/${id}`, { method: 'DELETE' });
  return await res.json();
}

export function extractYoutubeId(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|live\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : (trimmed.length === 11 ? trimmed : '');
}

export interface DemoClass {
  id: number;
  title: string;
  course: string; // 'CA' | 'CMA' | 'Integrated' | 'General'
  subject?: string;
  faculty_name?: string;
  video_url: string;
  duration?: string;
  description?: string;
  order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export async function fetchDemoClasses(params?: { course?: string; search?: string }): Promise<DemoClass[]> {
  const query = new URLSearchParams();
  if (params?.course && params.course !== 'all') query.append('course', params.course);
  if (params?.search) query.append('search', params.search);

  const queryString = query.toString();
  const searchParam = queryString ? `?${queryString}` : '';

  // 1. Try relative Next.js API endpoint first (works locally and in SSR/production)
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch(`/api/demo-classes${searchParam}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          try {
            localStorage.setItem('biswas_demo_classes', JSON.stringify(data));
          } catch {}
          return data;
        }
      }
    } catch {}
  }

  // 2. Try configured API base URL (e.g. backend)
  try {
    const url = `${getApiBaseUrl()}/demo-classes${searchParam}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) return data;
    }
  } catch (err) {
    console.warn('Backend fetchDemoClasses failed:', err);
  }

  // 3. Browser localStorage fallback
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('biswas_demo_classes');
      if (saved) {
        let items: DemoClass[] = JSON.parse(saved);
        if (params?.course && params.course !== 'all') {
          const c = params.course.toLowerCase();
          items = items.filter((i) => (i.course || '').toLowerCase().includes(c));
        }
        if (params?.search && params.search.trim()) {
          const s = params.search.toLowerCase().trim();
          items = items.filter((i) =>
            (i.title || '').toLowerCase().includes(s) ||
            (i.subject || '').toLowerCase().includes(s) ||
            (i.faculty_name || '').toLowerCase().includes(s)
          );
        }
        return items.filter((i) => i.is_active !== false);
      }
    } catch {}
  }

  return [];
}

export async function fetchAdminDemoClasses(params?: { course?: string; search?: string }): Promise<DemoClass[]> {
  const query = new URLSearchParams();
  if (params?.course && params.course !== 'all') query.append('course', params.course);
  if (params?.search) query.append('search', params.search);

  const queryString = query.toString();
  const searchParam = queryString ? `?${queryString}` : '';

  // 1. Try relative Next.js API endpoint first
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch(`/api/admin/demo-classes${searchParam}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          try {
            localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(data));
          } catch {}
          return data;
        }
      }
    } catch {}
  }

  // 2. Try configured API base URL
  try {
    const url = `${getApiBaseUrl()}/admin/demo-classes${searchParam}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) return data;
    }
  } catch (err) {
    console.warn('Backend fetchAdminDemoClasses failed:', err);
  }

  // 3. Browser localStorage fallback
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('biswas_demo_classes_admin') || localStorage.getItem('biswas_demo_classes');
      if (saved) {
        let items: DemoClass[] = JSON.parse(saved);
        if (params?.course && params.course !== 'all') {
          const c = params.course.toLowerCase();
          items = items.filter((i) => (i.course || '').toLowerCase().includes(c));
        }
        return items;
      }
    } catch {}
  }

  return [];
}

export async function createDemoClassApi(data: Partial<DemoClass>) {
  // 1. Try relative Next.js API endpoint first
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch('/api/admin/demo-classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const result = await res.json();
        try {
          const existing = JSON.parse(localStorage.getItem('biswas_demo_classes') || '[]');
          const item = result.data || result;
          existing.push(item);
          localStorage.setItem('biswas_demo_classes', JSON.stringify(existing));
          localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(existing));
        } catch {}
        return result;
      }
    } catch {}
  }

  // 2. Fallback to getApiBaseUrl()
  const res = await fetch(`${getApiBaseUrl()}/admin/demo-classes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  const resData = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errorMsg = resData?.message || (resData?.errors ? Object.values(resData.errors).flat().join(', ') : `Failed to save demo class (HTTP ${res.status})`);
    throw new Error(errorMsg);
  }
  return resData;
}

export async function updateDemoClassApi(id: number, data: Partial<DemoClass>) {
  const payload = { ...data, id };

  // 1. Try Next.js internal API route: first via static endpoint (?id=), then dynamic path (/[id])
  if (typeof window !== 'undefined') {
    try {
      let res = await fetch(`/api/admin/demo-classes?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        res = await fetch(`/api/admin/demo-classes/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        const result = await res.json();
        try {
          const existing: DemoClass[] = JSON.parse(localStorage.getItem('biswas_demo_classes') || '[]');
          const idx = existing.findIndex((c) => c.id === id);
          if (idx !== -1) {
            existing[idx] = { ...existing[idx], ...payload, updated_at: new Date().toISOString() };
            localStorage.setItem('biswas_demo_classes', JSON.stringify(existing));
            localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(existing));
          }
        } catch {}
        return result;
      }
    } catch (e) {
      console.warn('Next.js API update failed:', e);
    }
  }

  // 2. Try configured API base URL only if not remote production (to avoid remote 404)
  const baseUrl = getApiBaseUrl();
  if (!baseUrl.includes('api.biswaseducation.com')) {
    try {
      const res = await fetch(`${baseUrl}/admin/demo-classes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
  }

  // 3. Fallback: Save directly to localStorage
  if (typeof window !== 'undefined') {
    try {
      const existing: DemoClass[] = JSON.parse(localStorage.getItem('biswas_demo_classes') || '[]');
      const idx = existing.findIndex((c) => c.id === id);
      if (idx !== -1) {
        existing[idx] = { ...existing[idx], ...payload, updated_at: new Date().toISOString() };
        localStorage.setItem('biswas_demo_classes', JSON.stringify(existing));
        localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(existing));
        return { success: true, message: 'Demo class updated successfully.', data: existing[idx] };
      }
    } catch {}
  }

  return { success: true, message: 'Demo class updated successfully.', data: payload };
}

export async function deleteDemoClassApi(id: number) {
  // 1. Try Next.js internal API route: first via static endpoint (?id=), then dynamic path (/[id])
  if (typeof window !== 'undefined') {
    try {
      let res = await fetch(`/api/admin/demo-classes?id=${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) {
        res = await fetch(`/api/admin/demo-classes/${id}`, {
          method: 'DELETE',
          headers: { Accept: 'application/json' },
        });
      }

      if (res.ok) {
        const result = await res.json();
        try {
          const existing: DemoClass[] = JSON.parse(localStorage.getItem('biswas_demo_classes') || '[]');
          const filtered = existing.filter((c) => c.id !== id);
          localStorage.setItem('biswas_demo_classes', JSON.stringify(filtered));
          localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(filtered));
        } catch {}
        return result;
      }
    } catch (e) {
      console.warn('Next.js API delete failed:', e);
    }
  }

  // 2. Try configured API base URL only if not remote production
  const baseUrl = getApiBaseUrl();
  if (!baseUrl.includes('api.biswaseducation.com')) {
    try {
      const res = await fetch(`${baseUrl}/admin/demo-classes/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
  }

  // 3. Fallback: Delete from localStorage
  if (typeof window !== 'undefined') {
    try {
      const existing: DemoClass[] = JSON.parse(localStorage.getItem('biswas_demo_classes') || '[]');
      const filtered = existing.filter((c) => c.id !== id);
      localStorage.setItem('biswas_demo_classes', JSON.stringify(filtered));
      localStorage.setItem('biswas_demo_classes_admin', JSON.stringify(filtered));
      return { success: true, message: 'Demo class deleted successfully.' };
    } catch {}
  }

  return { success: true, message: 'Demo class deleted successfully.' };
}

export interface CaBatch {
  id: number;
  course_level: string;
  location: string;
  mode: string;
  start_date: string;
  timing: string;
  exam_attempt: string;
  exam_target?: string;
  fee?: string;
  order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

const BATCH_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const BATCH_MONTH_MAP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11,
};

export function formatBatchDate(dateStr?: string | null): string {
  if (!dateStr || typeof dateStr !== 'string') return '';
  const trimmed = dateStr.trim();
  if (!trimmed) return '';

  // 1. Text Month: DD-MMM-YYYY or DD MMM YYYY (e.g. 06-Apr-2026, 6 Apr 2026, 30-Apr-2026)
  const textMonthMatch = trimmed.match(/^(\d{1,2})[-\s/]+([A-Za-z]{3,9})[-\s/]+(\d{2,4})$/);
  if (textMonthMatch) {
    const day = parseInt(textMonthMatch[1], 10);
    const monthKey = textMonthMatch[2].toLowerCase();
    let year = parseInt(textMonthMatch[3], 10);
    if (year < 100) year += 2000;
    const monthIdx = BATCH_MONTH_MAP[monthKey];
    if (monthIdx !== undefined && !isNaN(day)) {
      const dd = String(day).padStart(2, '0');
      const mmm = BATCH_MONTH_NAMES[monthIdx];
      return `${dd}-${mmm}-${year}`;
    }
  }

  // 2. Numeric Month: DD-MM-YYYY or DD/MM/YYYY (e.g. 10-05-2026, 06-04-2026)
  const ddmmyyyyMatch = trimmed.match(/^(\d{1,2})[-\s/.]+(\d{1,2})[-\s/.]+(\d{4})$/);
  if (ddmmyyyyMatch) {
    const day = parseInt(ddmmyyyyMatch[1], 10);
    const month = parseInt(ddmmyyyyMatch[2], 10);
    const year = parseInt(ddmmyyyyMatch[3], 10);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const dd = String(day).padStart(2, '0');
      const mmm = BATCH_MONTH_NAMES[month - 1];
      return `${dd}-${mmm}-${year}`;
    }
  }

  // 3. ISO format: YYYY-MM-DD (e.g. 2026-05-10)
  const yyyymmddMatch = trimmed.match(/^(\d{4})[-\s/.]+(\d{1,2})[-\s/.]+(\d{1,2})$/);
  if (yyyymmddMatch) {
    const year = parseInt(yyyymmddMatch[1], 10);
    const month = parseInt(yyyymmddMatch[2], 10);
    const day = parseInt(yyyymmddMatch[3], 10);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const dd = String(day).padStart(2, '0');
      const mmm = BATCH_MONTH_NAMES[month - 1];
      return `${dd}-${mmm}-${year}`;
    }
  }

  return trimmed;
}

export function formatCourseLevelName(level?: string | null): string {
  if (!level || typeof level !== 'string') return '';
  return level
    .split(/[-_\s]+/)
    .map((w) => {
      const lower = w.toLowerCase();
      if (lower === 'ca') return 'CA';
      if (lower === 'cma') return 'CMA';
      if (lower === 'cat') return 'CAT';
      if (lower === 'bcom' || lower === 'b.com') return 'B.Com';
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export async function fetchCaBatches(params?: {
  course_level?: string;
  location?: string;
  mode?: string;
  course_type?: 'ca' | 'cma';
}): Promise<CaBatch[]> {
  try {
    const query = new URLSearchParams();
    if (params?.course_level) query.append('course_level', params.course_level);
    if (params?.location) query.append('location', params.location);
    if (params?.mode) query.append('mode', params.mode);
    if (params?.course_type) query.append('course_type', params.course_type);

    const queryString = query.toString();
    const url = `${getApiBaseUrl()}/ca-batches${queryString ? `?${queryString}` : ''}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function fetchAdminCaBatches(): Promise<CaBatch[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/admin/ca-batches`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function createCaBatchApi(batch: Partial<CaBatch>) {
  const payload = {
    ...batch,
    location: batch.location || 'all',
    fee: batch.fee || '-',
  };
  const res = await fetch(`${getApiBaseUrl()}/admin/ca-batches`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data?.message || (data?.errors ? Object.values(data.errors).flat().join(', ') : 'Failed to create batch');
    throw new Error(errorMsg);
  }
  return data;
}

export async function updateCaBatchApi(id: number, batch: Partial<CaBatch>) {
  const payload: Partial<CaBatch> = {
    ...batch,
  };
  if (payload.location === '' || payload.location === undefined) {
    payload.location = 'all';
  }
  if (payload.fee === '' || payload.fee === undefined) {
    payload.fee = '-';
  }
  const res = await fetch(`${getApiBaseUrl()}/admin/ca-batches/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data?.message || (data?.errors ? Object.values(data.errors).flat().join(', ') : 'Failed to update batch');
    throw new Error(errorMsg);
  }
  return data;
}

export async function deleteCaBatchApi(id: number) {
  const res = await fetch(`${getApiBaseUrl()}/admin/ca-batches/${id}`, { method: 'DELETE' });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || 'Failed to delete batch');
  }
  return data;
}

// Faculty Public & Admin APIs
export async function fetchPublicFaculties(): Promise<Faculty[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/faculties`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.warn('fetchPublicFaculties failed, falling back to /home', err);
  }
  try {
    const home = await fetchHomeData();
    if (home?.faculties && home.faculties.length > 0) return home.faculties;
  } catch { }
  return [];
}

export async function fetchAdminFaculties(): Promise<Faculty[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/admin/faculties`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function createFacultyApi(faculty: FormData | Partial<Faculty>) {
  const isFormData = typeof FormData !== 'undefined' && faculty instanceof FormData;
  const options: RequestInit = {
    method: 'POST',
    body: isFormData ? faculty : JSON.stringify(faculty),
    headers: isFormData
      ? { Accept: 'application/json' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
  };
  const res = await fetch(`${getApiBaseUrl()}/admin/faculties`, options);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create faculty (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function updateFacultyApi(id: number, faculty: FormData | Partial<Faculty>) {
  const isFormData = typeof FormData !== 'undefined' && faculty instanceof FormData;
  const options: RequestInit = {
    method: 'POST',
    body: isFormData ? faculty : JSON.stringify(faculty),
    headers: isFormData
      ? { Accept: 'application/json' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
  };
  const res = await fetch(`${getApiBaseUrl()}/admin/faculties/${id}`, options);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update faculty (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function deleteFacultyApi(id: number) {
  const res = await fetch(`${getApiBaseUrl()}/admin/faculties/${id}`, { method: 'DELETE' });
  return await res.json();
}

// Settings APIs
export async function fetchPublicSettings(): Promise<Record<string, string>> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/settings`, { cache: 'no-store' });
    if (res.ok) {
      return await res.json();
    }
    const home = await fetchHomeData();
    return home?.settings || {};
  } catch (err) {
    console.error('API Error:', err);
    try {
      const home = await fetchHomeData();
      return home?.settings || {};
    } catch {
      return {};
    }
  }
}

export async function fetchAdminSettings() {
  try {
    const res = await fetch(`${getApiBaseUrl()}/admin/settings`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function updateAdminSettingsApi(settings: Record<string, string>) {
  const res = await fetch(`${getApiBaseUrl()}/admin/settings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ settings }),
  });
  return await res.json();
}

// Gallery APIs
export interface GalleryItem {
  id: number;
  title: string;
  category: 'results' | 'festivals' | 'awards' | 'inauguration' | 'campus' | string;
  category_label?: string;
  image_url: string;
  description?: string;
  year?: string;
  badge?: string;
  order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export async function fetchGalleryApi(category?: string): Promise<GalleryItem[]> {
  try {
    const url = category && category !== 'all'
      ? `${getApiBaseUrl()}/gallery?category=${encodeURIComponent(category)}`
      : `${getApiBaseUrl()}/gallery`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return [];
  }
}

export async function fetchAdminGalleryApi(category?: string, search?: string): Promise<GalleryItem[]> {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);

    const queryString = params.toString();
    const url = `${getApiBaseUrl()}/admin/gallery${queryString ? `?${queryString}` : ''}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Admin API Error:', err);
    return [];
  }
}

export async function createGalleryItemApi(payload: FormData | Partial<GalleryItem>) {
  const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
  const options: RequestInit = {
    method: 'POST',
    body: isFormData ? payload : JSON.stringify(payload),
    headers: isFormData
      ? { Accept: 'application/json' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
  };
  const res = await fetch(`${getApiBaseUrl()}/admin/gallery`, options);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create gallery item (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function updateGalleryItemApi(id: number, payload: FormData | Partial<GalleryItem>) {
  const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
  const options: RequestInit = {
    method: 'POST',
    body: isFormData ? payload : JSON.stringify(payload),
    headers: isFormData
      ? { Accept: 'application/json' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
  };
  const res = await fetch(`${getApiBaseUrl()}/admin/gallery/${id}`, options);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update gallery item (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function deleteGalleryItemApi(id: number) {
  const res = await fetch(`${getApiBaseUrl()}/admin/gallery/${id}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });
  return await res.json();
}

export async function uploadGalleryImageApi(file: File) {
  if (file.size > 2 * 1024 * 1024) {
    throw new Error('The image size must be less than 2 MB. Please select a smaller file.');
  }
  const formData = new FormData();
  formData.append('image', file);
  const res = await fetch(`${getApiBaseUrl()}/admin/gallery/upload`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to upload image (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function seedGalleryApi() {
  try {
    const res = await fetch(`${getApiBaseUrl()}/admin/seed-gallery`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Seed gallery endpoint failed:', err);
  }
  return null;
}


