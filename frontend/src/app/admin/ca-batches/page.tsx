'use client';

import React, { useEffect, useState, useMemo } from 'react';
import {
  fetchAdminCaBatches,
  createCaBatchApi,
  updateCaBatchApi,
  deleteCaBatchApi,
  formatBatchDate,
  CaBatch,
} from '@/lib/api';
import {
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  X,
  GraduationCap,
  Calendar,
  Clock,
  Search,
  Filter,
  RefreshCw,
  Copy,
  AlertCircle,
  Layers,
  Eye,
  EyeOff,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface DatePickerProps {
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

function parseCustomDate(str: string): Date {
  if (!str) return new Date();
  const trimmed = str.trim();
  const numMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (numMatch) {
    const day = parseInt(numMatch[1], 10);
    const month = parseInt(numMatch[2], 10) - 1;
    const year = parseInt(numMatch[3], 10);
    return new Date(year, month, day);
  }
  const d = new Date(trimmed.replace(/-/g, ' '));
  if (!isNaN(d.getTime())) return d;
  const fallback = new Date(trimmed);
  return isNaN(fallback.getTime()) ? new Date() : fallback;
}

function formatDateDisplay(d: Date): string {
  const day = String(d.getDate()).padStart(2, '0');
  const month = SHORT_MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

function BatchDatePicker({ value, onChange, required }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => parseCustomDate(value));
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      setViewDate(parseCustomDate(value));
    }
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const selectedDate = value ? parseCustomDate(value) : null;
  const isDateSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  const today = new Date();
  const isToday = (day: number) => {
    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    );
  };

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const handleSelectDay = (day: number) => {
    const d = new Date(year, month, day);
    onChange(formatDateDisplay(d));
    setIsOpen(false);
  };

  const handleTodayClick = () => {
    const t = new Date();
    onChange(formatDateDisplay(t));
    setViewDate(t);
    setIsOpen(false);
  };

  const daysGrid: (number | null)[] = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysGrid.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    daysGrid.push(d);
  }

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 7 }, (_, i) => currentYear - 1 + i);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1d4ed8] transition-colors cursor-pointer"
        title="Open Calendar Date Picker"
      >
        <Calendar className="w-4 h-4" />
      </button>

      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={() => setIsOpen(true)}
        placeholder="e.g. 06-Apr-2026 or 11-May-2026"
        className="w-full pl-9 pr-14 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] font-medium"
      />

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold px-2 py-1 rounded-md bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#1d4ed8] transition-colors cursor-pointer border border-slate-200"
      >
        Pick Date
      </button>

      {/* Interactive Calendar Popover */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 z-50 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3.5 animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center justify-between gap-1 mb-3">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              <select
                value={month}
                onChange={(e) => setViewDate(new Date(year, Number(e.target.value), 1))}
                className="text-xs font-extrabold text-[#0e2a47] bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 cursor-pointer focus:outline-none"
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>{m}</option>
                ))}
              </select>

              <select
                value={year}
                onChange={(e) => setViewDate(new Date(Number(e.target.value), month, 1))}
                className="text-xs font-extrabold text-[#0e2a47] bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 cursor-pointer focus:outline-none"
              >
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[10px] font-bold uppercase text-slate-400">
            <span>Su</span>
            <span>Mo</span>
            <span>Tu</span>
            <span>We</span>
            <span>Th</span>
            <span>Fr</span>
            <span>Sa</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {daysGrid.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-8" />;
              }
              const selected = isDateSelected(day);
              const todayFlag = isToday(day);
              return (
                <button
                  key={`day-${day}`}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`h-8 w-8 mx-auto rounded-lg text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${selected
                    ? 'bg-[#1d4ed8] text-white font-bold shadow-xs'
                    : todayFlag
                      ? 'bg-amber-50 text-amber-900 border border-amber-300 font-bold'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#1d4ed8]'
                    }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-[11px]">
            <button
              type="button"
              onClick={handleTodayClick}
              className="text-[#1d4ed8] hover:underline font-bold cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const MODE_OPTIONS = [
  { value: 'face-to-face', label: 'Face to Face (Classroom)' },
  { value: 'live-online', label: 'Live Interactive Online' },
];

const TIMING_PRESETS = [
  '10.00 AM to 4.00 PM (Regular)',
  '08.30 AM to 01.30 PM (Morning)',
  '06.30 PM to 09.00 PM (Evening Mon to Fri)',
  '08.00 AM to 04.00 PM (Weekend Sat & Sun)',
];

const DEFAULT_CMA_BATCHES: CaBatch[] = [
  {
    id: 150,
    course_level: 'cma-foundation',
    location: 'all',
    mode: 'face-to-face',
    start_date: '15 Nov 2026',
    timing: '09.30 AM to 01.30 PM (Mon to Fri)',
    exam_attempt: 'June 2027 Exam',
    fee: '₹22,000',
    order: 9,
    is_active: true,
  },
  {
    id: 151,
    course_level: 'cma-foundation',
    location: 'all',
    mode: 'live-online',
    start_date: '01 Dec 2026',
    timing: '06.30 PM to 09.00 PM (Evening Batch)',
    exam_attempt: 'June 2027 Exam',
    fee: '₹20,000',
    order: 10,
    is_active: true,
  },
  {
    id: 152,
    course_level: 'cma-cat',
    location: 'all',
    mode: 'face-to-face',
    start_date: '10 Nov 2026',
    timing: '10.00 AM to 01.00 PM (Regular)',
    exam_attempt: 'June 2027 Exam',
    fee: '₹18,000',
    order: 11,
    is_active: true,
  },
  {
    id: 153,
    course_level: 'cma-intermediate',
    location: 'all',
    mode: 'face-to-face',
    start_date: '20 Nov 2026',
    timing: '08.30 AM to 02.00 PM (Mon to Sat)',
    exam_attempt: 'Dec 2027 Exam',
    fee: '₹42,000',
    order: 12,
    is_active: true,
  },
  {
    id: 154,
    course_level: 'cma-intermediate',
    location: 'all',
    mode: 'live-online',
    start_date: '05 Dec 2026',
    timing: '06.30 PM to 09.00 PM (Evening Batch)',
    exam_attempt: 'Dec 2027 Exam',
    fee: '₹38,000',
    order: 13,
    is_active: true,
  },
  {
    id: 155,
    course_level: 'cma-final',
    location: 'all',
    mode: 'face-to-face',
    start_date: '15 Nov 2026',
    timing: '08.00 AM to 04.00 PM (Weekend Sat & Sun)',
    exam_attempt: 'Dec 2027 Exam',
    fee: '₹52,000',
    order: 14,
    is_active: true,
  },
  {
    id: 156,
    course_level: 'cma-final',
    location: 'all',
    mode: 'live-online',
    start_date: '01 Dec 2026',
    timing: '06.30 PM to 09.00 PM (Evening Batch)',
    exam_attempt: 'Dec 2027 Exam',
    fee: '₹48,000',
    order: 15,
    is_active: true,
  },
];

export default function AdminCaBatchesPage() {
  const [batches, setBatches] = useState<CaBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<CaBatch | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterMode, setFilterMode] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Form Fields State
  const [courseLevel, setCourseLevel] = useState('ca-foundation');
  const [mode, setMode] = useState('face-to-face');
  const [startDate, setStartDate] = useState('');
  const [timing, setTiming] = useState('');
  const [examAttempt, setExamAttempt] = useState('');
  const [order, setOrder] = useState<number | string>(1);
  const [isActive, setIsActive] = useState(true);

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const loadBatches = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminCaBatches();
      let list = data || [];

      // Ensure CMA batches are present if missing from backend server
      const hasCma = list.some((b) => b.course_level?.toLowerCase().includes('cma'));
      if (!hasCma) {
        list = [...list, ...DEFAULT_CMA_BATCHES];
        // Background sync to backend so they persist permanently
        (async () => {
          for (const item of DEFAULT_CMA_BATCHES) {
            try {
              await createCaBatchApi({
                course_level: item.course_level,
                location: item.location || 'all',
                mode: item.mode,
                start_date: item.start_date,
                timing: item.timing,
                exam_attempt: item.exam_attempt,
                fee: item.fee || '-',
                order: item.order,
                is_active: item.is_active,
              });
            } catch {
              // Ignore background sync errors
            }
          }
        })();
      }

      setBatches(list);
    } catch (e) {
      console.error(e);
      setToastMessage({ type: 'error', text: 'Failed to load batches from server.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatches();
  }, []);

  const openCreateModal = () => {
    setEditingBatch(null);
    setCourseLevel('ca-foundation');
    setMode('face-to-face');
    setStartDate('06-Apr-2026');
    setTiming('10.00 AM to 4.00 PM (Regular)');
    setExamAttempt('Sept 2026 Exam');
    setOrder(batches.length + 1);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEditModal = (b: CaBatch) => {
    setEditingBatch(b);
    setCourseLevel(b.course_level);
    setMode(b.mode);
    setStartDate(b.start_date);
    setTiming(b.timing);
    setExamAttempt(b.exam_attempt);
    setOrder(b.order ?? 1);
    setIsActive(b.is_active);
    setModalOpen(true);
  };

  const handleDuplicate = (b: CaBatch) => {
    setEditingBatch(null);
    setCourseLevel(b.course_level);
    setMode(b.mode);
    setStartDate(b.start_date);
    setTiming(b.timing);
    setExamAttempt(`${b.exam_attempt} (Next Batch)`);
    setOrder(batches.length + 1);
    setIsActive(true);
    setModalOpen(true);
    setToastMessage({ type: 'success', text: `Pre-filled form from batch #${b.id}. Adjust details and click Create.` });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      course_level: courseLevel.trim(),
      location: 'all',
      mode: mode.trim(),
      start_date: formatBatchDate(startDate.trim()) || startDate.trim(),
      timing: timing.trim(),
      exam_attempt: examAttempt.trim(),
      fee: '-',
      order: Number(order) || 0,
      is_active: isActive,
    };

    try {
      if (editingBatch) {
        await updateCaBatchApi(editingBatch.id, payload);
        setToastMessage({ type: 'success', text: 'Batch & timing schedule updated successfully!' });
      } else {
        await createCaBatchApi(payload);
        setToastMessage({ type: 'success', text: 'New batch & timing created successfully!' });
      }
      setModalOpen(false);
      await loadBatches();
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Failed to save batch. Please check required fields.';
      setToastMessage({ type: 'error', text: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCaBatchApi(id);
      setToastMessage({ type: 'success', text: 'Batch deleted successfully.' });
      setDeleteConfirmId(null);
      await loadBatches();
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Failed to delete batch.';
      setToastMessage({ type: 'error', text: msg });
    }
  };

  const handleToggleActive = async (b: CaBatch) => {
    try {
      await updateCaBatchApi(b.id, { is_active: !b.is_active });
      setToastMessage({
        type: 'success',
        text: `Batch #${b.id} is now ${!b.is_active ? 'Active on website' : 'Disabled'}.`,
      });
      await loadBatches();
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Failed to toggle status.';
      setToastMessage({ type: 'error', text: msg });
    }
  };

  // Helper labels
  const getLevelBadge = (level: string) => {
    const isCma = level.toLowerCase().includes('cma');
    const isCa = level.toLowerCase().includes('ca');
    const display = level.replace(/-/g, ' ').toUpperCase();

    if (isCma) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-black tracking-wider">
          <GraduationCap className="w-3 h-3 text-emerald-600" /> {display}
        </span>
      );
    }
    if (isCa) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-[10px] font-black tracking-wider">
          <GraduationCap className="w-3 h-3 text-[#1d4ed8]" /> {display}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-black tracking-wider">
        {display}
      </span>
    );
  };

  const getModeBadge = (modeStr: string) => {
    const isOnline = modeStr.toLowerCase().includes('online');
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold ${isOnline
          ? 'bg-purple-50 text-purple-700 border border-purple-200'
          : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
      >
        <Layers className="w-3 h-3" />
        {modeStr.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
      </span>
    );
  };

  // Filtered Batches
  const filteredBatches = useMemo(() => {
    return batches.filter((b) => {
      // Search keyword query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          b.course_level.toLowerCase().includes(q) ||
          b.mode.toLowerCase().includes(q) ||
          b.start_date.toLowerCase().includes(q) ||
          b.timing.toLowerCase().includes(q) ||
          b.exam_attempt.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      // Course Level / Program Filter
      if (filterCourse !== 'all') {
        if (filterCourse === 'ca-all') {
          if (!b.course_level.toLowerCase().startsWith('ca-')) return false;
        } else if (filterCourse === 'cma-all') {
          if (!b.course_level.toLowerCase().startsWith('cma-')) return false;
        } else if (b.course_level !== filterCourse) {
          return false;
        }
      }

      // Mode Filter
      if (filterMode !== 'all') {
        if (!b.mode.toLowerCase().includes(filterMode.toLowerCase())) return false;
      }

      // Status Filter
      if (filterStatus !== 'all') {
        if (filterStatus === 'active' && !b.is_active) return false;
        if (filterStatus === 'disabled' && b.is_active) return false;
      }

      return true;
    });
  }, [batches, searchQuery, filterCourse, filterMode, filterStatus]);

  // Summary Metrics
  const activeCount = batches.filter((b) => b.is_active).length;
  const caCount = batches.filter((b) => b.course_level.toLowerCase().startsWith('ca-')).length;
  const cmaCount = batches.filter((b) => b.course_level.toLowerCase().startsWith('cma-')).length;
  const f2fCount = batches.filter((b) => b.mode.toLowerCase().includes('face')).length;
  const onlineCount = batches.filter((b) => b.mode.toLowerCase().includes('online')).length;

  return (
    <div className="space-y-6">

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl text-xs font-bold animate-in slide-in-from-top-3 duration-200 border ${toastMessage.type === 'success'
            ? 'bg-[#0c3974] text-white border-blue-400'
            : 'bg-rose-700 text-white border-rose-400'
            }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-300" />
          )}
          <span>{toastMessage.text}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 rounded-lg hover:bg-white/20 transition-colors ml-2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0e2a47] via-[#0c3974] to-[#1d4ed8] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" /> Class Schedule & Timings Management
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Batches & Timings Management
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Create, edit, schedule, and manage upcoming CA & CMA batch commencement dates, daily timings, and class delivery modes.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={loadBatches}
            className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl border border-white/20 backdrop-blur-xs transition-colors cursor-pointer"
            title="Refresh Batches Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#0e2a47] font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-xl hover:shadow-2xl transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add New Batch & Timing
          </button>
        </div>
      </div>

      {/* Summary Stat Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Total Batches</span>
            <span className="text-2xl font-black text-[#0e2a47]">{batches.length}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center font-bold">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Active Online</span>
            <span className="text-2xl font-black text-emerald-600">{activeCount}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">CA Batches</span>
            <span className="text-2xl font-black text-[#0c3974]">{caCount}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0c3974] flex items-center justify-center font-bold">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">CMA Batches</span>
            <span className="text-2xl font-black text-teal-700">{cmaCount}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between col-span-2 sm:col-span-1">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Class Delivery</span>
            <span className="text-xs font-black text-slate-800 block mt-1">{f2fCount} F2F / {onlineCount} Online</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">

          {/* Keyword Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course level, timing, attempt..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Course Level Filter */}
          <div className="md:col-span-3">
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] font-semibold text-slate-700 bg-white"
            >
              <option value="all">All Course Programs</option>
              <optgroup label="CA Courses">
                <option value="ca-all">All CA Batches</option>
                <option value="ca-foundation">CA Foundation</option>
                <option value="ca-intermediate">CA Intermediate</option>
                <option value="ca-final">CA Final</option>
              </optgroup>
              <optgroup label="CMA Courses">
                <option value="cma-all">All CMA Batches</option>
                <option value="cma-foundation">CMA Foundation</option>
                <option value="cma-cat">CMA CAT</option>
                <option value="cma-intermediate">CMA Intermediate</option>
                <option value="cma-final">CMA Final</option>
              </optgroup>
            </select>
          </div>

          {/* Mode Filter */}
          <div className="md:col-span-3">
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] font-semibold text-slate-700 bg-white"
            >
              <option value="all">All Class Modes</option>
              <option value="face-to-face">Face to Face</option>
              <option value="live-online">Live Online</option>
            </select>
          </div>

        </div>

        {/* Second Row: Quick Filter Badges */}
        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status:</span>
            {[
              { key: 'all', label: 'All Status' },
              { key: 'active', label: 'Active Only' },
              { key: 'disabled', label: 'Disabled Only' },
            ].map((st) => (
              <button
                key={st.key}
                onClick={() => setFilterStatus(st.key)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${filterStatus === st.key
                  ? 'bg-[#0c3974] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-slate-500">
            Showing <strong className="text-[#0e2a47]">{filteredBatches.length}</strong> of {batches.length} batches
          </span>
        </div>
      </div>

      {/* Batches Table & Listings */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-700 uppercase text-[10px] tracking-wider font-extrabold border-b border-slate-200">
              <tr>
                <th className="px-5 py-4 w-12 text-center">#</th>
                <th className="px-5 py-4">Course Level</th>
                <th className="px-5 py-4">Class Mode</th>
                <th className="px-5 py-4">Commencement</th>
                <th className="px-5 py-4">Timing & Schedule</th>
                <th className="px-5 py-4">Target Attempt</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#1d4ed8]" />
                    <span>Loading batch schedules and timings...</span>
                  </td>
                </tr>
              ) : filteredBatches.length > 0 ? (
                filteredBatches.map((b, idx) => (
                  <tr key={b.id} className="hover:bg-blue-50/40 transition-colors group">
                    <td className="px-5 py-4 text-center font-bold text-slate-400">
                      {idx + 1}
                    </td>

                    {/* Course Level */}
                    <td className="px-5 py-4">
                      {getLevelBadge(b.course_level)}
                    </td>

                    {/* Mode */}
                    <td className="px-5 py-4">
                      {getModeBadge(b.mode)}
                    </td>

                    {/* Start Date */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 font-extrabold text-[#1d4ed8]">
                        <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{formatBatchDate(b.start_date)}</span>
                      </div>
                    </td>

                    {/* Day & Timing */}
                    <td className="px-5 py-4 max-w-sm">
                      <div className="flex items-start gap-1.5 font-medium text-slate-800">
                        <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{b.timing}</span>
                      </div>
                    </td>

                    {/* Target Exam Attempt */}
                    <td className="px-5 py-4">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px]">
                        {b.exam_attempt}
                      </span>
                    </td>

                    {/* Status Toggle */}
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => handleToggleActive(b)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${b.is_active
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                          }`}
                        title="Click to toggle visibility on website"
                      >
                        {b.is_active ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" /> Active
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3 text-slate-500" /> Disabled
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleDuplicate(b)}
                          className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-colors cursor-pointer"
                          title="Duplicate / Copy this Batch"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors cursor-pointer"
                          title="Edit Batch & Timing"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(b.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                          title="Delete Batch"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center space-y-3">
                    <p className="text-slate-400 text-sm">No batches match the selected filters or search query.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setFilterCourse('all');
                        setFilterMode('all');
                        setFilterStatus('all');
                      }}
                      className="text-xs text-[#1d4ed8] font-bold hover:underline cursor-pointer"
                    >
                      Clear all filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId !== null && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-lg font-black text-slate-900">Delete Batch Listing?</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Are you sure you want to delete batch #{deleteConfirmId}? This will remove the batch and timing schedule from the website.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="px-5 py-2.5 rounded-full font-bold text-xs text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-full shadow-md transition-colors cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Batch Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto space-y-5">

            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-600">
                  {editingBatch ? `Editing Batch #${editingBatch.id}` : 'Create New Batch Schedule'}
                </span>
                <h3 className="text-xl font-extrabold text-[#0e2a47]">
                  {editingBatch ? 'Edit Batch & Timing Listing' : 'Add New Batch & Timing Listing'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">

              {/* Row 1: Course Level & Class Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">
                    Course Level <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={courseLevel}
                    onChange={(e) => setCourseLevel(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white text-slate-800"
                  >
                    <optgroup label="Chartered Accountancy (CA)">
                      <option value="ca-foundation">CA Foundation</option>
                      <option value="ca-intermediate">CA Intermediate</option>
                      <option value="ca-final">CA Final</option>
                    </optgroup>
                    <optgroup label="Cost and Management Accounting (CMA)">
                      <option value="cma-foundation">CMA Foundation</option>
                      <option value="cma-cat">CMA CAT</option>
                      <option value="cma-intermediate">CMA Intermediate</option>
                      <option value="cma-final">CMA Final</option>
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">
                    Class Mode <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white text-slate-800"
                  >
                    {MODE_OPTIONS.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Commencement Start Date & Target Exam Attempt */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">
                    Commencement Start Date <span className="text-rose-500">*</span>
                  </label>
                  <BatchDatePicker
                    value={startDate}
                    onChange={setStartDate}
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">
                    Target Exam Attempt <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={examAttempt}
                    onChange={(e) => setExamAttempt(e.target.value)}
                    placeholder="e.g. Sept 2026 Exam or May 2027"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>
              </div>

              {/* Row 3: Day & Timing Schedule */}
              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">
                  Day & Timing Schedule <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={timing}
                    onChange={(e) => setTiming(e.target.value)}
                    placeholder="e.g. 10.00 AM to 4.00 PM (Regular)"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                </div>

                {/* Quick Timing Presets */}
                <div className="flex items-center gap-1.5 flex-wrap pt-2">
                  <span className="text-[10px] font-bold text-slate-400">Quick Presets:</span>
                  {TIMING_PRESETS.map((preset, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setTiming(preset)}
                      className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-[10px] font-semibold text-slate-600 transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Display Order & Active Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
                  />
                  <span className="text-[10px] text-slate-400">Lower numbers appear first on the site.</span>
                </div>

                <div className="flex items-center gap-3 pt-4 sm:pt-0">
                  <input
                    type="checkbox"
                    id="batch_active"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-5 h-5 accent-[#0c3974] rounded cursor-pointer"
                  />
                  <label htmlFor="batch_active" className="font-bold text-slate-800 text-xs cursor-pointer select-none">
                    Visible & Active on Website
                  </label>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-end gap-3 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-full font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-2.5 bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2 text-xs"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                    </>
                  ) : editingBatch ? (
                    'Update Batch'
                  ) : (
                    'Create Batch'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
