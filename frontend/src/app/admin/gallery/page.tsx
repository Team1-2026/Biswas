'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  fetchAdminGalleryApi,
  createGalleryItemApi,
  updateGalleryItemApi,
  deleteGalleryItemApi,
  seedGalleryApi,
  GalleryItem,
  getStorageUrl,
} from '@/lib/api';
import {
  Image as ImageIcon,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Upload,
  ExternalLink,
  Eye,
  EyeOff,
  Maximize2,
  Grid,
  List,
  RefreshCw,
  Tag,
} from 'lucide-react';

const PREDEFINED_CATEGORIES = [
  { key: 'onam', label: 'Onam Festivities', defaultBadge: 'Cultural Fest', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  { key: 'xmas', label: 'Christmas & New Year', defaultBadge: 'Holiday Joy', color: 'bg-rose-100 text-rose-900 border-rose-300' },
  { key: 'awards', label: 'Awards Ceremony', defaultBadge: 'Merit Achievers', color: 'bg-purple-100 text-purple-900 border-purple-300' },
  { key: 'anniversary', label: 'Anniversary & Milestones', defaultBadge: 'Milestones', color: 'bg-blue-100 text-blue-900 border-blue-300' },
  { key: 'inauguration', label: 'Campus Inauguration', defaultBadge: 'Foundation', color: 'bg-cyan-100 text-cyan-900 border-cyan-300' },
  { key: 'classes', label: 'Campus & Classes', defaultBadge: 'Classroom Life', color: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
  { key: 'results', label: 'CA & CMA Exam Results', defaultBadge: 'AIR Rankers', color: 'bg-amber-100 text-amber-900 border-amber-300' },
];

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Dynamic categories: predefined + any custom categories present in items
  const allCategories = useMemo(() => {
    const list = [...PREDEFINED_CATEGORIES];
    const existingKeys = new Set(list.map((c) => c.key));

    items.forEach((item) => {
      if (item.category && !existingKeys.has(item.category)) {
        existingKeys.add(item.category);
        list.push({
          key: item.category,
          label: item.category_label || item.category,
          defaultBadge: item.badge || 'Campus Event',
          color: 'bg-teal-100 text-teal-900 border-teal-300',
        });
      }
    });

    return list;
  }, [items]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [deleteConfirmItem, setDeleteConfirmItem] = useState<GalleryItem | null>(null);

  // New Category Creation State
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryKey, setNewCategoryKey] = useState('');

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  // Toast State
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [syncingServer, setSyncingServer] = useState(false);

  const syncDefaultGalleryToServer = async () => {
    setSyncingServer(true);
    showToast('success', 'Synchronizing standard gallery archive to server database...');
    try {
      const res = await seedGalleryApi();
      if (res && res.success) {
        showToast('success', `Successfully synchronized ${res.total || 95} gallery photos to server database!`);
        await loadGalleryItems();
      } else {
        showToast('error', res?.message || 'Failed to sync gallery to server.');
      }
    } catch (err) {
      console.error(err);
      showToast('error', 'Sync encountered an error.');
    } finally {
      setSyncingServer(false);
    }
  };

  // Image Source Mode: 'file' | 'url'
  const [imageInputMode, setImageInputMode] = useState<'file' | 'url'>('url');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const modalBodyRef = useRef<HTMLDivElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'onam',
    category_label: 'Onam Festivities',
    image_url: '',
    description: '',
    year: '2026',
    badge: 'Cultural Fest',
    order: 1,
    is_active: true,
  });

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const loadGalleryItems = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminGalleryApi();
      setItems(data || []);
    } catch (err) {
      console.error('Failed to load gallery items', err);
      showToast('error', 'Failed to fetch gallery items from backend');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    fetchAdminGalleryApi()
      .then((data) => {
        if (isMounted) setItems(data || []);
      })
      .catch((err) => {
        console.error('Failed to load gallery items', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenCreateModal = () => {
    setEditingItem(null);
    setSelectedFile(null);
    setImagePreview('');
    setImageInputMode('url');
    setIsAddingCategory(false);
    setNewCategoryName('');
    setNewCategoryKey('');
    const defaultCat = allCategories[0] || { key: 'onam', label: 'Onam Festivities', defaultBadge: 'Cultural Fest' };
    setFormData({
      title: '',
      category: defaultCat.key,
      category_label: defaultCat.label,
      image_url: '',
      description: '',
      year: new Date().getFullYear().toString(),
      badge: defaultCat.defaultBadge,
      order: (items.length > 0 ? Math.max(...items.map((i) => i.order || 0)) : 0) + 1,
      is_active: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: GalleryItem) => {
    setEditingItem(item);
    setSelectedFile(null);
    setImagePreview(item.image_url);
    setImageInputMode('url');
    setIsAddingCategory(false);
    setNewCategoryName('');
    setNewCategoryKey('');
    setFormData({
      title: item.title || '',
      category: item.category || 'onam',
      category_label: item.category_label || '',
      image_url: item.image_url || '',
      description: item.description || '',
      year: item.year || '',
      badge: item.badge || '',
      order: item.order ?? 1,
      is_active: item.is_active ?? true,
    });
    setIsModalOpen(true);
  };

  const handleCategoryChange = (catKey: string) => {
    const matched = allCategories.find((c) => c.key === catKey);
    setFormData((prev) => ({
      ...prev,
      category: catKey,
      category_label: matched ? matched.label : catKey,
      badge: prev.badge || (matched ? matched.defaultBadge : ''),
    }));
  };

  const processSelectedFile = (file?: File) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('error', 'Image size must be less than 2 MB. Please select a smaller file.');
      alert('Image size must be less than 2 MB. Please select a smaller file.');
      return;
    }
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      // Auto-scroll down smoothly to preview and submit section on mobile
      setTimeout(() => {
        if (modalBodyRef.current) {
          modalBodyRef.current.scrollTo({
            top: modalBodyRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }
      }, 150);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processSelectedFile(file);
    if (e.target) e.target.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a photo title.');
      return;
    }

    if (selectedFile && selectedFile.size > 2 * 1024 * 1024) {
      showToast('error', 'Image size must be less than 2 MB. Please select a smaller file.');
      alert('Image size must be less than 2 MB. Please select a smaller file.');
      return;
    }

    if (isAddingCategory) {
      if (!newCategoryName.trim()) {
        alert('Please enter a name for the new category.');
        return;
      }
      const slug = newCategoryKey.trim() || slugify(newCategoryName);
      formData.category = slug;
      formData.category_label = newCategoryName.trim();
      if (!formData.badge) {
        formData.badge = newCategoryName.trim();
      }
    }

    if (!selectedFile && !formData.image_url.trim()) {
      alert('Please select an image file to upload or enter an image URL.');
      return;
    }

    setSubmitting(true);
    try {
      if (selectedFile) {
        // Multipart/form-data upload
        const data = new FormData();
        data.append('title', formData.title.trim());
        data.append('category', formData.category);
        if (formData.category_label) data.append('category_label', formData.category_label);
        if (formData.description) data.append('description', formData.description);
        if (formData.year) data.append('year', formData.year);
        if (formData.badge) data.append('badge', formData.badge);
        data.append('order', formData.order.toString());
        data.append('is_active', formData.is_active ? '1' : '0');
        data.append('image', selectedFile);

        if (editingItem) {
          await updateGalleryItemApi(editingItem.id, data);
          showToast('success', 'Gallery photo updated successfully!');
        } else {
          await createGalleryItemApi(data);
          showToast('success', 'New gallery photo added successfully!');
        }
      } else {
        // Direct JSON payload
        const payload: Partial<GalleryItem> = {
          title: formData.title.trim(),
          category: formData.category,
          category_label: formData.category_label,
          image_url: formData.image_url.trim(),
          description: formData.description,
          year: formData.year,
          badge: formData.badge,
          order: Number(formData.order),
          is_active: formData.is_active,
        };

        if (editingItem) {
          await updateGalleryItemApi(editingItem.id, payload);
          showToast('success', 'Gallery photo updated successfully!');
        } else {
          await createGalleryItemApi(payload);
          showToast('success', 'New gallery photo added successfully!');
        }
      }

      setIsModalOpen(false);
      await loadGalleryItems();
    } catch (err: unknown) {
      console.error('Error saving gallery item:', err);
      const msg = err instanceof Error ? err.message : 'Failed to save gallery item. Please check backend connection.';
      showToast('error', msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (item: GalleryItem) => {
    const updatedStatus = !item.is_active;
    // Optimistic UI update
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, is_active: updatedStatus } : i))
    );

    try {
      await updateGalleryItemApi(item.id, { is_active: updatedStatus });
      showToast('success', `Photo is now ${updatedStatus ? 'visible' : 'hidden'} on public site.`);
    } catch (err) {
      console.error(err);
      showToast('error', 'Failed to update visibility status.');
      loadGalleryItems();
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirmItem) return;
    try {
      await deleteGalleryItemApi(deleteConfirmItem.id);
      showToast('success', `"${deleteConfirmItem.title}" has been deleted.`);
      setDeleteConfirmItem(null);
      loadGalleryItems();
    } catch (err) {
      console.error(err);
      showToast('error', 'Failed to delete photo.');
    }
  };

  // Filtered Items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Status filter
      if (statusFilter === 'active' && !item.is_active) return false;
      if (statusFilter === 'inactive' && item.is_active) return false;
      // Search
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const inTitle = item.title?.toLowerCase().includes(q);
        const inDesc = item.description?.toLowerCase().includes(q);
        const inBadge = item.badge?.toLowerCase().includes(q);
        const inYear = item.year?.toLowerCase().includes(q);
        const inCat = item.category_label?.toLowerCase().includes(q);
        if (!inTitle && !inDesc && !inBadge && !inYear && !inCat) return false;
      }
      return true;
    });
  }, [items, selectedCategory, statusFilter, searchTerm]);

  const activeCount = items.filter((i) => i.is_active).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border flex items-center gap-3 text-sm font-bold animate-in fade-in slide-in-from-top-4 duration-200 ${
            toast.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
              : 'bg-rose-50 text-rose-900 border-rose-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Action Header */}
      <div className="bg-gradient-to-r from-[#0c3974] via-[#0e2a47] to-[#12365a] rounded-3xl text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-wider border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Public Media Management
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Gallery & Media Section
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Add, edit, reorder, and remove photo highlights for CA/CMA results, annual awards, Onam festivities, classroom life, and campus events.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <span className="bg-white/10 px-3 py-1 rounded-xl font-bold border border-white/10">
              Total Photos: <strong className="text-amber-400">{items.length}</strong>
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-xl font-bold border border-white/10">
              Active on Site: <strong className="text-emerald-400">{activeCount}</strong>
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-xl font-bold border border-white/10">
              Categories: <strong className="text-blue-200">5+</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={syncDefaultGalleryToServer}
            disabled={syncingServer}
            title="Seed and synchronize default gallery photos to the server database"
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-3 rounded-2xl border border-white/20 backdrop-blur-xs transition-all shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncingServer ? 'animate-spin text-amber-400' : 'text-amber-400'}`} />
            {syncingServer ? 'Syncing Server...' : 'Sync Gallery to Server'}
          </button>

          <Link
            href="/gallery"
            target="_blank"
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-3 rounded-2xl border border-white/20 backdrop-blur-xs transition-all shadow-xs"
          >
            <ExternalLink className="w-4 h-4 text-amber-400" /> View Public Gallery
          </Link>

          <button
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-[#0c3974] font-black text-xs px-5 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Add New Photo
          </button>
        </div>
      </div>

      {/* Control Bar: Search, Category Pills, Status, View Mode */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
        {/* Row 1: Search & Toggles */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, description, ranker badge, year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all font-medium"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
              className="text-xs font-bold bg-slate-50 border border-slate-200 text-slate-700 px-3 py-2 rounded-xl focus:outline-hidden focus:border-[#1d4ed8] cursor-pointer"
            >
              <option value="all">All Statuses ({items.length})</option>
              <option value="active">Active Only ({activeCount})</option>
              <option value="inactive">Hidden ({items.length - activeCount})</option>
            </select>

            {/* View Mode Toggle */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0c3974] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Grid Cards View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-[#0c3974] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Table List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Refresh */}
            <button
              onClick={loadGalleryItems}
              disabled={loading}
              className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
              title="Refresh Items"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#1d4ed8]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Row 2: Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0c3974] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Categories ({items.length})
          </button>
          {allCategories.map((cat) => {
            const count = items.filter((i) => i.category === cat.key).length;
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#0c3974] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Cards Grid or Table */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-xs">
          <RefreshCw className="w-8 h-8 text-[#1d4ed8] animate-spin mx-auto mb-3" />
          <p className="text-sm font-bold text-[#0c3974]">Loading gallery items...</p>
          <p className="text-xs text-slate-400 mt-1">Connecting to backend SQLite database</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-[#1d4ed8] flex items-center justify-center mx-auto">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#0e2a47]">No Gallery Photos Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              {searchTerm || selectedCategory !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters or search keywords.'
                : 'Get started by clicking the "Add New Photo" button above.'}
            </p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 bg-[#0c3974] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md hover:bg-[#08264d] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add First Photo
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const catInfo = allCategories.find((c) => c.key === item.category);
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group"
              >
                {/* Image Banner */}
                <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getStorageUrl(item.image_url)}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => setLightboxItem(item)}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://placehold.co/600x400/e2e8f0/1e293b?text=Image+Not+Found';
                    }}
                  />

                  {/* Overlay Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
                    <span
                      className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border ${
                        catInfo ? catInfo.color : 'bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      {item.category_label || item.category}
                    </span>
                    {item.year && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-xs">
                        {item.year}
                      </span>
                    )}
                  </div>

                  {/* Order & Visibility status */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-black/60 text-white backdrop-blur-xs font-mono">
                      #{item.order}
                    </span>
                    <button
                      onClick={() => handleToggleActive(item)}
                      title={item.is_active ? 'Visible on site (Click to hide)' : 'Hidden (Click to show)'}
                      className={`p-1.5 rounded-lg text-white backdrop-blur-xs transition-colors shadow-xs ${
                        item.is_active
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-slate-700/80 hover:bg-slate-800'
                      }`}
                    >
                      {item.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Preview click overlay button */}
                  <button
                    onClick={() => setLightboxItem(item)}
                    className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                  >
                    <span className="bg-black/60 backdrop-blur-xs text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" /> Preview Photo
                    </span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    {item.badge && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                        <Tag className="w-2.5 h-2.5 text-amber-600" /> {item.badge}
                      </span>
                    )}

                    <h3 className="text-sm font-bold text-[#0c3974] line-clamp-2 leading-snug">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-bold text-[11px] ${
                        item.is_active ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.is_active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'
                        }`}
                      />
                      {item.is_active ? 'Live' : 'Hidden'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(item)}
                        className="p-2 rounded-xl text-slate-600 hover:text-[#1d4ed8] hover:bg-blue-50 transition-colors"
                        title="Edit Photo Details"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmItem(item)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">Order</th>
                  <th className="p-4">Photo Preview</th>
                  <th className="p-4">Title & Details</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Year / Badge</th>
                  <th className="p-4">Visibility</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredItems.map((item) => {
                  const catInfo = allCategories.find((c) => c.key === item.category);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 font-mono font-bold text-slate-500">#{item.order}</td>
                      <td className="p-4">
                        <div
                          className="w-16 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer relative group shrink-0"
                          onClick={() => setLightboxItem(item)}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getStorageUrl(item.image_url)}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/campus_hero_hd.webp';
                            }}
                          />
                        </div>
                      </td>
                      <td className="p-4 max-w-xs">
                        <p className="font-bold text-[#0c3974] line-clamp-1">{item.title}</p>
                        {item.description && (
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        )}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span
                          className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider border ${
                            catInfo ? catInfo.color : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {item.category_label || item.category}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap space-y-1">
                        {item.year && (
                          <span className="block text-[11px] font-bold text-slate-600">
                            Year: {item.year}
                          </span>
                        )}
                        {item.badge && (
                          <span className="inline-block text-[10px] font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            {item.badge}
                          </span>
                        )}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleActive(item)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                            item.is_active
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {item.is_active ? (
                            <>
                              <Eye className="w-3 h-3 text-emerald-600" /> Active
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" /> Hidden
                            </>
                          )}
                        </button>
                      </td>
                      <td className="p-4 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenEditModal(item)}
                          className="p-2 rounded-xl text-slate-600 hover:text-[#1d4ed8] hover:bg-blue-50 transition-colors inline-flex items-center gap-1 font-bold"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirmItem(item)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors inline-flex items-center gap-1 font-bold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-[#0c3974] text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#0c3974] flex items-center justify-center font-bold">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black tracking-tight">
                    {editingItem ? 'Edit Gallery Photo' : 'Add New Gallery Photo'}
                  </h3>
                  <p className="text-xs text-blue-200">
                    {editingItem
                      ? 'Update captions, category, badge, order, or replace image.'
                      : 'Upload an image or enter a URL to showcase in the public gallery.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form with Scrollable Body & Sticky Action Footer */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 overflow-hidden">
              <div
                ref={modalBodyRef}
                className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 overscroll-contain"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
              {/* Photo Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Photo Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CA & CMA Top Rankers & Exam Results 2026"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>

              {/* Category & Category Label (With Add New Category option) */}
              {isAddingCategory ? (
                <div className="p-4 bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-blue-50/90 border-2 border-dashed border-blue-300 rounded-2xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0c3974] flex items-center gap-1.5 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-[#1d4ed8]" /> Create New Category
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCategory(false);
                        setNewCategoryName('');
                        setNewCategoryKey('');
                        const fallback = allCategories[0] || { key: 'onam', label: 'Onam Festivities', defaultBadge: 'Cultural Fest' };
                        setFormData((prev) => ({
                          ...prev,
                          category: fallback.key,
                          category_label: fallback.label,
                          badge: prev.badge || fallback.defaultBadge,
                        }));
                      }}
                      className="text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Cancel (Use Existing Category)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        New Category Name / Title <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Sports Day 2026, Alumni Meet"
                        value={newCategoryName}
                        onChange={(e) => {
                          const name = e.target.value;
                          setNewCategoryName(name);
                          const slug = slugify(name);
                          setNewCategoryKey(slug);
                          setFormData((prev) => ({
                            ...prev,
                            category: slug,
                            category_label: name,
                            badge: prev.badge || name,
                          }));
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-blue-200 bg-white text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                        autoFocus
                      />
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Display name shown across categories and cards.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Category Identifier / Slug <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. sports-day-2026"
                        value={newCategoryKey}
                        onChange={(e) => {
                          const slug = slugify(e.target.value);
                          setNewCategoryKey(slug);
                          setFormData((prev) => ({
                            ...prev,
                            category: slug,
                          }));
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-blue-200 bg-white text-xs font-mono font-semibold text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Unique slug identifier (used in URLs and database).
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Category <span className="text-rose-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingCategory(true);
                          setNewCategoryName('');
                          setNewCategoryKey('');
                        }}
                        className="text-[11px] font-black text-[#1d4ed8] hover:text-[#0c3974] flex items-center gap-1 cursor-pointer hover:underline"
                      >
                        <Plus className="w-3 h-3" /> Add New Category
                      </button>
                    </div>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        if (e.target.value === '__add_new__') {
                          setIsAddingCategory(true);
                          setNewCategoryName('');
                          setNewCategoryKey('');
                        } else {
                          handleCategoryChange(e.target.value);
                        }
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer"
                    >
                      <optgroup label="Select Category">
                        {allCategories.map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {cat.label} ({cat.key})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Other Options">
                        <option value="__add_new__" className="text-blue-600 font-bold">
                          ➕ + Add New Category...
                        </option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Category Display Label
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Latest Results"
                      value={formData.category_label}
                      onChange={(e) => setFormData({ ...formData, category_label: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Image Input Selection: Upload vs URL */}
              <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Image Source <span className="text-rose-500">*</span>
                  </label>
                  <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setImageInputMode('file')}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        imageInputMode === 'file'
                          ? 'bg-[#0c3974] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageInputMode('url')}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        imageInputMode === 'url'
                          ? 'bg-[#0c3974] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Image URL
                    </button>
                  </div>
                </div>

                {imageInputMode === 'file' ? (
                  <div>
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const file = e.dataTransfer.files?.[0];
                        if (file) processSelectedFile(file);
                      }}
                      className="border-2 border-dashed border-slate-300 hover:border-[#1d4ed8] rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-white transition-all group"
                    >
                      <Upload className="w-8 h-8 text-slate-400 group-hover:text-[#1d4ed8] transition-colors mb-2" />
                      <span className="text-xs font-bold text-slate-700 group-hover:text-[#1d4ed8]">
                        {selectedFile ? selectedFile.name : 'Click to choose image or drag & drop'}
                      </span>
                      <span className="text-[11px] text-slate-400 mt-1">
                        PNG, JPG, WEBP, or GIF (Max 2MB)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>

                    {selectedFile && (
                      <div className="flex items-center justify-between mt-2 px-1">
                        <span className="text-[11px] text-emerald-700 font-semibold">
                          Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null);
                            setImagePreview(editingItem?.image_url || '');
                          }}
                          className="text-[11px] text-rose-600 hover:text-rose-800 font-bold underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      placeholder="https://biswaseducation.com/assets/img/results/Pg5-BIMS.jpg or /storage/gallery/..."
                      value={formData.image_url}
                      onChange={(e) => {
                        setFormData({ ...formData, image_url: e.target.value });
                        setImagePreview(e.target.value);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      Direct HTTP/HTTPS link to image asset or backend storage path.
                    </p>
                  </div>
                )}

                {/* Live Image Preview */}
                {imagePreview && (
                  <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center gap-4">
                    <div className="w-24 h-16 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getStorageUrl(imagePreview)}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://placehold.co/600x400/e2e8f0/1e293b?text=Invalid+Image';
                        }}
                      />
                    </div>
                    <div className="text-xs text-slate-600">
                      <p className="font-bold text-slate-800">Preview Ready</p>
                      <p className="text-[11px] text-slate-500">
                        {selectedFile
                          ? `${(selectedFile.size / 1024).toFixed(1)} KB uploaded`

                          : 'URL verified for preview'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description / Caption
                </label>
                <textarea
                  rows={3}
                  placeholder="Provide context, rank details, student achievements, or event highlights..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                />
              </div>

              {/* Year, Badge & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Year (e.g. 2026)
                  </label>
                  <input
                    type="text"
                    placeholder="2026"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Badge Tag
                  </label>
                  <input
                    type="text"

                    placeholder="e.g. All India Rankers"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all font-mono"
                  />
                </div>
              </div>

              {/* Active Toggle Switch */}
              <div className="pt-2 flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div>
                  <p className="text-xs font-bold text-slate-800">Publish on Public Website</p>
                  <p className="text-[11px] text-slate-500">
                    When enabled, this photo will be live on the Gallery and Events pages immediately.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              </div>

              {/* Form Action Buttons (Sticky Footer - always visible on mobile) */}
              <div className="shrink-0 p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-black text-xs px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                  {editingItem ? 'Save Changes' : 'Upload & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0e2a47] rounded-3xl overflow-hidden shadow-2xl text-white border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Photo */}
            <div className="w-full max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getStorageUrl(lightboxItem.image_url)}
                alt={lightboxItem.title}
                className="max-h-[60vh] w-auto max-w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/campus_hero_hd.webp';
                }}
              />
            </div>

            {/* Info footer */}
            <div className="p-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-400 text-[#0c3974]">
                  {lightboxItem.category_label || lightboxItem.category}
                </span>
                {lightboxItem.badge && (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                    {lightboxItem.badge}
                  </span>
                )}
                {lightboxItem.year && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200">
                    {lightboxItem.year}
                  </span>
                )}
              </div>
              <h2 className="text-lg font-bold text-white">{lightboxItem.title}</h2>
              {lightboxItem.description && (
                <p className="text-xs text-blue-100 leading-relaxed">{lightboxItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-[#0e2a47]">Delete Gallery Photo?</h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to remove &ldquo;{deleteConfirmItem.title}&rdquo;? This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmItem(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-5 py-2.5 rounded-xl text-xs font-black bg-rose-600 hover:bg-rose-700 text-white shadow-md transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
