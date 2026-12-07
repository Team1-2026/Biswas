'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchAdminDashboard, updateEnquiryStatusApi, Enquiry } from '@/lib/api';
import { Inbox, GraduationCap, Users, Clock, ArrowRight, CheckCircle2, PhoneCall, RefreshCw, Image as ImageIcon } from 'lucide-react';

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState<{
    total_courses: number;
    total_enquiries: number;
    pending_enquiries: number;
    total_faculty: number;
    total_ca_batches?: number;
    total_gallery_items?: number;
    recent_enquiries: Enquiry[];
  } | null>(null);

  const [loading, setLoading] = useState(true);

  const loadMetrics = async () => {
    try {
      const res = await fetchAdminDashboard();
      if (res) setMetrics(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminDashboard()
      .then((res) => {
        if (res) setMetrics(res);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    // Optimistic update: instantly switch button / badge state with 0ms delay
    const prevMetrics = metrics;
    setMetrics((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        recent_enquiries: prev.recent_enquiries.map((e) =>
          e.id === id ? { ...e, status: status as Enquiry['status'] } : e
        ),
      };
    });

    try {
      await updateEnquiryStatusApi(id, status);
    } catch (e) {
      console.error('Failed to update status:', e);
      setMetrics(prevMetrics);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#0e2a47] to-[#13315c] text-white p-6 sm:p-8 rounded-3xl shadow-xl">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            OVERVIEW DASHBOARD
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Welcome to Biswas Admin Portal
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm mt-1">
            Manage course offerings, student admission inquiries, faculty members, and site parameters in real-time.
          </p>
        </div>

        <button
          onClick={loadMetrics}
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/20 backdrop-blur-xs transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        
        {/* Card 1: Total Enquiries */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#0e2a47] mt-1">
              {metrics?.total_enquiries ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-emerald-600 mt-1">Direct website submissions</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Pending Leads */}
        <div className="bg-white rounded-2xl p-6 border border-amber-200 bg-amber-50/20 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Pending Leads</p>
            <h3 className="text-3xl font-extrabold text-[#f59e0b] mt-1">
              {metrics?.pending_enquiries ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-amber-700 mt-1">Requires counselor callback</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#f59e0b] flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Batches & Timings */}
        <Link href="/admin/ca-batches" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between hover:border-amber-400 hover:shadow-md transition-all">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Batches &amp; Timings</p>
            <h3 className="text-3xl font-extrabold text-[#0e2a47] mt-1">
              {metrics?.total_ca_batches ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-amber-600 mt-1">Active class schedules</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </Link>

        {/* Card 3: Active Courses (Commented Out)
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Courses</p>
            <h3 className="text-3xl font-extrabold text-[#0e2a47] mt-1">
              {metrics?.total_courses ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-slate-500 mt-1">CA, CMA, B.Com offerings</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>
        */}

        {/* Card 3: Total Faculty */}
        <Link href="/admin/faculty" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between hover:border-emerald-300 hover:shadow-md transition-all">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Faculty Members</p>
            <h3 className="text-3xl font-extrabold text-[#0e2a47] mt-1">
              {metrics?.total_faculty ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-slate-500 mt-1">Expert educators</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </Link>

        {/* Card 4: Gallery Photos */}
        <Link href="/admin/gallery" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between hover:border-indigo-300 hover:shadow-md transition-all">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Gallery Photos</p>
            <h3 className="text-3xl font-extrabold text-[#0e2a47] mt-1">
              {metrics?.total_gallery_items ?? 0}
            </h3>
            <p className="text-[11px] font-semibold text-indigo-600 mt-1">Results & campus events</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <ImageIcon className="w-6 h-6" />
          </div>
        </Link>

      </div>

      {/* Recent Enquiries Table Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#0e2a47]">
              Recent Student Admission Enquiries
            </h3>
            <p className="text-xs text-slate-500">
              Latest lead inquiries submitted via the website form
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] hover:text-[#0e2a47] transition-colors"
          >
            View All Enquiries <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Student Name</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Course Interested</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {metrics?.recent_enquiries && metrics.recent_enquiries.length > 0 ? (
                metrics.recent_enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-[#0e2a47]">{enq.name}</td>
                    <td className="p-4 font-mono">{enq.phone}</td>
                    <td className="p-4 font-semibold text-blue-700">{enq.course_interested || 'General'}</td>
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
                          Enrolled / Closed
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {enq.status === 'new' && (
                        <button
                          onClick={() => handleStatusChange(enq.id, 'contacted')}
                          className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg transition-colors inline-flex items-center gap-1"
                        >
                          <PhoneCall className="w-3 h-3" /> Mark Contacted
                        </button>
                      )}
                      {enq.status !== 'closed' && (
                        <button
                          onClick={() => handleStatusChange(enq.id, 'closed')}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-lg transition-colors inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Close Lead
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    No enquiries submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
