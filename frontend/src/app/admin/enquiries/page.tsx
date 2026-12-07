'use client';

import React, { useEffect, useState } from 'react';
import { fetchAdminEnquiries, updateEnquiryStatusApi, deleteEnquiryApi, Enquiry } from '@/lib/api';
import { PhoneCall, CheckCircle2, Trash2, Mail, Phone, Calendar, Search, Filter, Clock, Loader2 } from 'lucide-react';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const loadEnquiries = async () => {
    try {
      const data = await fetchAdminEnquiries(filterStatus);
      setEnquiries(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminEnquiries(filterStatus)
      .then((data) => setEnquiries(data || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [filterStatus]);

  const handleStatusUpdate = async (id: number, status: Enquiry['status']) => {
    if (selectedEnquiry?.status === status) return;

    // Optimistic update: instantly switch active button and table badge with 0ms delay
    const prevSelected = selectedEnquiry;
    const prevEnquiries = [...enquiries];

    setSelectedEnquiry((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    setUpdatingId(id);

    try {
      await updateEnquiryStatusApi(id, status);
    } catch (e) {
      console.error('Failed to update status:', e);
      setSelectedEnquiry(prevSelected);
      setEnquiries(prevEnquiries);
      alert('Failed to update status. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      await deleteEnquiryApi(id);
      loadEnquiries();
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
    }
  };

  const filteredList = enquiries.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.phone.includes(searchTerm) ||
    (e.course_interested && e.course_interested.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0e2a47]">Student Enquiries & Leads</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage incoming course inquiry requests from prospective students.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
          {['all', 'new', 'contacted', 'closed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl uppercase transition-colors ${
                filterStatus === status
                  ? 'bg-[#0e2a47] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by student name, phone number, or course..."
          className="w-full text-sm focus:outline-none text-slate-800"
        />
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Student</th>
                <th className="p-4">Phone / Email</th>
                <th className="p-4">Course</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    Loading enquiries...
                  </td>
                </tr>
              ) : filteredList.length > 0 ? (
                filteredList.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-[#0e2a47]">
                      {enq.name}
                    </td>
                    <td className="p-4">
                      <div className="font-mono font-medium">{enq.phone}</div>
                      {enq.email && <div className="text-slate-400 text-[11px]">{enq.email}</div>}
                    </td>
                    <td className="p-4 font-semibold text-blue-700">
                      {enq.course_interested || 'General Enquiry'}
                    </td>
                    <td className="p-4 text-slate-500">
                      {new Date(enq.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      {enq.status === 'new' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">
                          New Lead
                        </span>
                      )}
                      {enq.status === 'contacted' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">
                          Contacted
                        </span>
                      )}
                      {enq.status === 'closed' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                          Closed / Enrolled
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedEnquiry(enq)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => handleDelete(enq.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    No enquiries matching filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-extrabold text-[#0e2a47] mb-4">
              Enquiry Details #{selectedEnquiry.id}
            </h3>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-100">
                <p className="text-base font-bold text-[#0e2a47]">{selectedEnquiry.name}</p>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
                  <Phone className="w-4 h-4 text-blue-600" /> {selectedEnquiry.phone}
                </div>
                {selectedEnquiry.email && (
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Mail className="w-4 h-4 text-blue-600" /> {selectedEnquiry.email}
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <Calendar className="w-4 h-4 text-slate-400" /> Submitted on {new Date(selectedEnquiry.created_at).toLocaleString()}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-slate-500 mb-1">Course Interested:</span>
                <span className="font-bold text-blue-700">{selectedEnquiry.course_interested || 'General'}</span>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-slate-500 mb-1">Student Message:</span>
                <p className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 italic border border-slate-100">
                  {selectedEnquiry.message || 'No additional message submitted.'}
                </p>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-slate-500 mb-2">Update Lead Status:</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(selectedEnquiry.id, 'new')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedEnquiry.status === 'new'
                        ? 'bg-amber-500 text-white shadow-xs ring-2 ring-amber-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    New Lead
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(selectedEnquiry.id, 'contacted')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedEnquiry.status === 'contacted'
                        ? 'bg-blue-600 text-white shadow-xs ring-2 ring-blue-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    {updatingId === selectedEnquiry.id && selectedEnquiry.status === 'contacted' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <PhoneCall className="w-3.5 h-3.5" />
                    )}
                    Contacted
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(selectedEnquiry.id, 'closed')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedEnquiry.status === 'closed'
                        ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                    }`}
                  >
                    {updatingId === selectedEnquiry.id && selectedEnquiry.status === 'closed' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    Closed / Enrolled
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-6 mt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
