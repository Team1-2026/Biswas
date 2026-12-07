'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  fetchAdminFaculties,
  createFacultyApi,
  updateFacultyApi,
  deleteFacultyApi,
  Faculty,
  getStorageUrl,
} from '@/lib/api';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  GraduationCap,
  Sparkles,
  UserCheck,
  AlertCircle,
  Upload,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';

export default function AdminFacultyPage() {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageInputMode, setImageInputMode] = useState<'file' | 'url'>('file');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const modalBodyRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    qualification: '',
    bio: '',
    image_url: '',
    order: 1,
  });

  const processSelectedFile = (file?: File) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size must be less than 2 MB. Please select a smaller file.');
      return;
    }
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processSelectedFile(file);
    if (e.target) e.target.value = '';
  };

  const normalizeName = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]/g, '');

  const loadFaculties = async () => {
    try {
      setLoading(true);
      const serverList = (await fetchAdminFaculties()) || [];
      setFaculties(serverList.sort((a, b) => (a.order || 0) - (b.order || 0)));
    } catch (e) {
      console.error('Failed to load faculties', e);
      setStatusMessage({ text: 'Failed to load faculty profiles from server.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaculties();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingFaculty(null);
    setSelectedFile(null);
    setImagePreview('');
    setImageInputMode('file');
    setFormData({
      name: '',
      designation: '',
      qualification: '',
      bio: '',
      image_url: '',
      order: faculties.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (faculty: Faculty) => {
    setEditingFaculty(faculty);
    setSelectedFile(null);
    setImagePreview(faculty.image_url || '');
    setImageInputMode(faculty.image_url ? 'url' : 'file');
    setFormData({
      name: faculty.name || '',
      designation: faculty.designation || '',
      qualification: faculty.qualification || '',
      bio: faculty.bio || '',
      image_url: faculty.image_url || '',
      order: faculty.order || 1,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter the faculty full name.');
      return;
    }
    if (!formData.qualification.trim()) {
      alert('Please enter qualifications.');
      return;
    }
    if (!formData.designation.trim()) {
      alert('Please enter designation.');
      return;
    }

    if (!editingFaculty) {
      const cleanInputName = normalizeName(formData.name);
      const existing = faculties.find(
        (f) => normalizeName(f.name) === cleanInputName
      );
      if (existing) {
        alert(`A faculty member named "${existing.name}" already exists. Please edit that faculty member instead of creating a duplicate.`);
        return;
      }
    }

    if (imageInputMode === 'file' && selectedFile && selectedFile.size > 2 * 1024 * 1024) {
      alert('Image size must be less than 2 MB. Please select a smaller file.');
      return;
    }

    setSubmitting(true);
    try {
      if (imageInputMode === 'file' && selectedFile) {
        const data = new FormData();
        data.append('name', formData.name.trim());
        data.append('designation', formData.designation.trim());
        data.append('qualification', formData.qualification.trim());
        if (formData.bio) data.append('bio', formData.bio);
        data.append('order', (formData.order || 1).toString());
        data.append('image', selectedFile);

        if (editingFaculty) {
          await updateFacultyApi(editingFaculty.id, data);
          setStatusMessage({ text: `Faculty "${formData.name.trim()}" updated successfully!`, type: 'success' });
        } else {
          await createFacultyApi(data);
          setStatusMessage({ text: `Faculty "${formData.name.trim()}" created successfully!`, type: 'success' });
        }
      } else {
        const payload: Partial<Faculty> = {
          name: formData.name.trim(),
          designation: formData.designation.trim(),
          qualification: formData.qualification.trim(),
          bio: formData.bio,
          image_url: imageInputMode === 'file' ? (editingFaculty?.image_url || '') : formData.image_url.trim(),
          order: formData.order || 1,
        };

        if (editingFaculty) {
          await updateFacultyApi(editingFaculty.id, payload);
          setStatusMessage({ text: `Faculty "${formData.name.trim()}" updated successfully!`, type: 'success' });
        } else {
          await createFacultyApi(payload);
          setStatusMessage({ text: `Faculty "${formData.name.trim()}" created successfully!`, type: 'success' });
        }
      }

      setIsModalOpen(false);
      await loadFaculties();
      setTimeout(() => setStatusMessage(null), 4000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save faculty details';
      alert(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`Are you sure you want to remove faculty member "${name}" from the database?`)) {
      try {
        await deleteFacultyApi(id);
        setStatusMessage({ text: `Faculty "${name}" deleted successfully.`, type: 'success' });
        await loadFaculties();
        setTimeout(() => setStatusMessage(null), 3000);
      } catch (err) {
        alert('Failed to delete faculty member');
      }
    }
  };

  const filteredFaculties = faculties.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.qualification.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0e2a47]">Faculty & Advisory Board Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage teaching faculty, qualifications, bios, and profile images directly in the server database.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={loadFaculties}
            disabled={loading}
            title="Reload faculties directly from the server database"
            className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-3.5 py-3 rounded-2xl shadow-2xs transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>

          <button
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New Faculty Member
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {statusMessage && (
        <div
          className={`px-4 py-3 rounded-2xl flex items-center justify-between text-xs font-semibold shadow-2xs animate-fade-in ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-slate-700">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by faculty name, qualification (e.g. CA, CMA, FCA), or designation..."
          className="w-full text-sm focus:outline-none text-slate-800"
        />
      </div>

      {/* Faculty Data Grid / Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
            Loading faculty directory from server...
          </div>
        ) : filteredFaculties.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <UserCheck className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">
              {searchTerm ? 'No matching faculty members found' : 'No faculty members in server database'}
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {searchTerm
                ? 'Try a different search keyword.'
                : 'Upload faculty members directly using the "Add New Faculty Member" button above. Each entry is saved directly to the database without seeders.'}
            </p>
            {!searchTerm && (
              <button
                onClick={handleOpenCreateModal}
                className="inline-flex items-center gap-2 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer mt-2"
              >
                <Plus className="w-4 h-4" /> Add First Faculty Member
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">Faculty Member</th>
                  <th className="p-4">Designation</th>
                  <th className="p-4">Qualification</th>
                  <th className="p-4 text-center">Order</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredFaculties.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {member.image_url ? (
                          <img
                            src={getStorageUrl(member.image_url)}
                            alt={member.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/faculties/faculty1.webp';
                            }}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#1d4ed8] flex items-center justify-center font-bold">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                        )}
                        <div>
                          <div className="font-extrabold text-slate-900 text-sm">{member.name}</div>
                          <div className="text-[11px] text-slate-400 line-clamp-1">{member.bio || 'No bio provided'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-slate-700">{member.designation}</td>
                    <td className="p-4">
                      <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 font-extrabold px-2.5 py-0.5 rounded-full text-[11px]">
                        {member.qualification}
                      </span>
                    </td>
                    <td className="p-4 text-center font-extrabold text-slate-500">{member.order}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(member)}
                          className="p-2 rounded-xl text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Edit Faculty"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(member.id, member.name)}
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Delete Faculty"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Faculty Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 shrink-0 relative bg-white">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 sm:top-5 right-4 sm:right-5 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-black text-[#0e2a47] mb-1">
                {editingFaculty ? 'Edit Faculty Details' : 'Add New Faculty Member'}
              </h2>
              <p className="text-xs text-slate-500">
                Enter academic credentials, designation, bio, and upload photo (max 2 MB).
              </p>
            </div>

            {/* Form with Scrollable Body & Pinned Sticky Submit Footer */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 overflow-hidden">
              <div
                ref={modalBodyRef}
                className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 overscroll-contain"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. CA Ullas Parackal FCA"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Qualification *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.qualification}
                      onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                      placeholder="e.g. FCA, CMA AIR 7"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={formData.order}
                      onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    placeholder="e.g. Founder & Managing Director | Practicing CA"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Image Input Selection: Upload vs URL */}
                <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Photo Source
                    </label>
                    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => {
                          setImageInputMode('file');
                          if (!selectedFile) {
                            setImagePreview(editingFaculty?.image_url || '');
                          }
                        }}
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
                        onClick={() => {
                          setImageInputMode('url');
                          setImagePreview(formData.image_url);
                        }}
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
                        className="border-2 border-dashed border-slate-300 hover:border-[#1d4ed8] rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer bg-white transition-all group"
                      >
                        <Upload className="w-7 h-7 text-slate-400 group-hover:text-[#1d4ed8] transition-colors mb-1.5" />
                        <span className="text-xs font-bold text-slate-700 group-hover:text-[#1d4ed8]">
                          {selectedFile ? selectedFile.name : 'Click to choose image or drag & drop'}
                        </span>
                        <span className="text-[11px] text-slate-400 mt-1">
                          JPG, PNG, or WEBP (Max size: less than 2 MB)
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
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
                              setImagePreview(editingFaculty?.image_url || '');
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
                        placeholder="https://biswaseducation.com/assets/img/faculties/faculty1.jpg or /storage/faculties/..."
                        value={formData.image_url}
                        onChange={(e) => {
                          setFormData({ ...formData, image_url: e.target.value });
                          setImagePreview(e.target.value);
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:outline-none focus:border-[#1d4ed8] focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                      <p className="text-[11px] text-slate-400 mt-1">
                        Direct link to image asset or backend storage path.
                      </p>
                    </div>
                  )}

                  {/* Live Image Preview */}
                  {imagePreview && (
                    <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 relative shrink-0">
                        <img
                          src={getStorageUrl(imagePreview)}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://placehold.co/400x400/e2e8f0/1e293b?text=Invalid+Image';
                          }}
                        />
                      </div>
                      <div className="text-xs space-y-0.5">
                        <p className="font-bold text-slate-700">Photo Preview</p>
                        <p className="text-[11px] text-slate-400">
                          {imageInputMode === 'file' ? 'Uploaded file preview' : 'Remote / storage image preview'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Academic Bio / Profile Description
                  </label>
                  <textarea
                    rows={3}
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Teaching experience, subjects handled, rank details..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Sticky Submit Footer */}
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
                  className="bg-[#0e2a47] hover:bg-blue-900 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : editingFaculty ? 'Update Faculty' : 'Create Faculty'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
