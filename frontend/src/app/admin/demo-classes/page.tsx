'use client';

import React, { useEffect, useState } from 'react';
import {
  fetchAdminDemoClasses,
  createDemoClassApi,
  updateDemoClassApi,
  deleteDemoClassApi,
  extractYoutubeId,
  DemoClass,
} from '@/lib/api';
import {
  Plus,
  Trash2,
  Edit3,
  Video,
  ExternalLink,
  Search,
  CheckCircle2,
  X,
  Play,
  Loader2,
  Clock,
  User,
  BookOpen,
  Filter,
} from 'lucide-react';

const COURSE_OPTIONS = [
  { value: 'CA', label: 'CA (Chartered Accountancy)' },
  { value: 'CMA', label: 'CMA (Cost & Management Accounting)' },
  { value: 'Integrated', label: 'Integrated Programmes (CA/CMA + B.Com)' },
  { value: 'General', label: 'General / Orientation' },
];

export default function AdminDemoClassesPage() {
  const [classes, setClasses] = useState<DemoClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<DemoClass | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState('CA');
  const [subject, setSubject] = useState('');
  const [facultyName, setFacultyName] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [order, setOrder] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(true);

  // Video Preview Modal State
  const [previewVideoId, setPreviewVideoId] = useState<string | null>(null);

  const loadDemoClasses = async () => {
    try {
      const data = await fetchAdminDemoClasses({
        course: selectedCourse !== 'all' ? selectedCourse : undefined,
        search: search.trim() || undefined,
      });
      setClasses(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDemoClasses();
  }, [selectedCourse]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadDemoClasses();
  };

  const openAddModal = () => {
    setEditingClass(null);
    setTitle('');
    setCourse('CA');
    setSubject('');
    setFacultyName('');
    setVideoUrl('');
    setDuration('');
    setDescription('');
    setOrder(classes.length + 1);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEditModal = (item: DemoClass) => {
    setEditingClass(item);
    setTitle(item.title || '');
    setCourse(item.course || 'CA');
    setSubject(item.subject || '');
    setFacultyName(item.faculty_name || '');
    setVideoUrl(item.video_url || '');
    setDuration(item.duration || '');
    setDescription(item.description || '');
    setOrder(item.order ?? 0);
    setIsActive(item.is_active ?? true);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl.trim()) {
      alert('Please enter a YouTube video URL.');
      return;
    }

    setSaving(true);
    setSuccessMsg('');

    try {
      const payload: Partial<DemoClass> = {
        title: title.trim(),
        course,
        subject: subject.trim() || undefined,
        faculty_name: facultyName.trim() || undefined,
        video_url: videoUrl.trim(),
        duration: duration.trim() || undefined,
        description: description.trim() || undefined,
        order: Number(order) || 0,
        is_active: isActive,
      };

      if (editingClass) {
        await updateDemoClassApi(editingClass.id, payload);
        setSuccessMsg(`"${title}" updated successfully!`);
      } else {
        await createDemoClassApi(payload);
        setSuccessMsg(`"${title}" added successfully!`);
      }

      setModalOpen(false);
      await loadDemoClasses();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err: any) {
      console.error(err);
      alert(err?.message || 'Failed to save demo class video. Please check your inputs.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, itemTitle: string) => {
    if (confirm(`Are you sure you want to delete "${itemTitle}"?`)) {
      await deleteDemoClassApi(id);
      loadDemoClasses();
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0e2a47] flex items-center gap-2">
            <Video className="w-6 h-6 text-red-600" /> Demo Classes &amp; Video Lectures
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Add, update, or remove demo class videos displayed on the public Demo Classes page.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-semibold text-xs px-5 py-3 rounded-2xl shadow-md transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Demo Class Video
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-bold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Course Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          <button
            onClick={() => setSelectedCourse('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedCourse === 'all'
                ? 'bg-[#0c3974] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Courses
          </button>
          {COURSE_OPTIONS.map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedCourse(c.value)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCourse === c.value
                  ? 'bg-[#0c3974] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c.value}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topic, subject, faculty..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </form>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full p-12 text-center text-slate-400 font-medium">
            Loading demo class videos...
          </div>
        ) : classes.length > 0 ? (
          classes.map((item) => {
            const ytId = extractYoutubeId(item.video_url);

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div>
                  {/* Video Thumbnail Preview */}
                  <div className="relative aspect-video bg-slate-900 overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Play Button Overlay */}
                    <button
                      onClick={() => setPreviewVideoId(ytId)}
                      className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#0c3974]/90 hover:bg-[#08264d] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer"
                      title="Preview Video"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>

                    {/* Top Course Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-white/95 text-[#0c3974] shadow-xs">
                        {item.course}
                      </span>
                      {item.subject && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-xs">
                          {item.subject}
                        </span>
                      )}
                    </div>

                    {/* Duration Pill */}
                    {item.duration && (
                      <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.duration}</span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-extrabold text-[#0e2a47] line-clamp-2">
                      {item.title}
                    </h3>

                    {item.faculty_name && (
                      <p className="text-xs font-semibold text-[#1d4ed8] flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        <span>{item.faculty_name}</span>
                      </p>
                    )}

                    {item.description && (
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    <div className="pt-2 text-[10px] text-slate-400 font-mono truncate">
                      URL: {item.video_url}
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        item.is_active ? 'bg-emerald-500' : 'bg-slate-300'
                      }`}
                    />
                    <span className="text-[11px] font-semibold text-slate-500">
                      {item.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 text-slate-500 hover:text-[#0c3974] hover:bg-white rounded-lg transition-colors cursor-pointer"
                      title="Edit Demo Class"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full p-12 bg-white rounded-3xl border border-dashed border-slate-300 text-center space-y-3">
            <Video className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="text-sm font-bold text-slate-700">No demo classes found</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Click &quot;Add Demo Class Video&quot; to add your first lecture video for students to watch.
            </p>
            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 bg-[#0c3974] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Demo Class
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-[#0e2a47] mb-1">
              {editingClass ? 'Edit Demo Class Video' : 'Add Demo Class Video'}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter the lecture topic and YouTube link. The video will appear on the Demo Classes page.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-600 mb-1">
                  Video / Topic Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Previous Year vs Assessment Year"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-600 mb-1">
                    Course Program *
                  </label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white font-medium"
                  >
                    {COURSE_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-600 mb-1">
                    Subject / Paper Name
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Direct Tax / Costing"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>
              </div>

              {/* YouTube Video URL Input with Auto-detection */}
              <div className="p-3.5 bg-red-50/60 border border-red-100 rounded-2xl space-y-2">
                <label className="block font-bold uppercase text-red-900 mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-red-600" /> YouTube Video URL *
                  </span>
                  {videoUrl && (
                    <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                      ID: {extractYoutubeId(videoUrl)}
                    </span>
                  )}
                </label>
                <input
                  type="url"
                  required
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-red-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />

                {videoUrl && (
                  <div className="flex items-center gap-2 pt-1">
                    <img
                      src={`https://img.youtube.com/vi/${extractYoutubeId(videoUrl)}/default.jpg`}
                      alt="Thumbnail preview"
                      className="w-14 h-10 object-cover rounded-md border border-slate-200 bg-slate-800 shrink-0"
                    />
                    <div className="text-[10px] text-slate-600">
                      <p className="font-semibold text-slate-800">Thumbnail Preview</p>
                      <a
                        href={videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-0.5"
                      >
                        Watch on YouTube <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-600 mb-1">
                    Faculty Name
                  </label>
                  <input
                    type="text"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                    placeholder="e.g. CA Ullas Parackal"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-600 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 45 mins / 1.5 hrs"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-600 mb-1">
                  Description / Topic Notes
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief note about the key concepts covered..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 items-center pt-1">
                <div>
                  <label className="block font-bold uppercase text-slate-600 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>

                <div className="pt-4 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isActiveCheck"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 text-[#0c3974] rounded-md focus:ring-[#0c3974]"
                  />
                  <label htmlFor="isActiveCheck" className="text-xs font-bold text-slate-700 cursor-pointer">
                    Visible on website
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-full font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0c3974] hover:bg-[#08264d] text-white font-bold rounded-full shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingClass ? 'Save Changes' : 'Add Demo Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {previewVideoId && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setPreviewVideoId(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/40 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${previewVideoId}?autoplay=1`}
                title="Demo Class Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
