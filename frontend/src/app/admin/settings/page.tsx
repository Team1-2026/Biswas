'use client';

import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, Loader2, Sparkles, Phone, Mail, Video } from 'lucide-react';
import { fetchAdminSettings, updateAdminSettingsApi, fetchCourses, updateCourseApi, extractYoutubeId, Course } from '@/lib/api';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({
    badge_text: 'ADMISSIONS OPEN 2026',
    hero_title: 'Build A Brighter Tomorrow.',
    hero_subtitle: 'Expert coaching for CA, CMA and B.Com with a strong foundation, experienced faculty and a track record of success.',
    phone_number: '+91 99479 15836',
    whatsapp_number: '+91 94471 25370',
    email_address: 'biswaseducation@gmail.com',
    ca_youtube_url: '',
    cma_youtube_url: '',
  });

  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    Promise.all([fetchAdminSettings(), fetchCourses()])
      .then(([settingsData, coursesData]) => {
        const mapped: Record<string, string> = {};

        if (Array.isArray(settingsData)) {
          settingsData.forEach((item: { key: string; value: string }) => {
            mapped[item.key] = item.value;
          });
        }

        if (Array.isArray(coursesData) && coursesData.length > 0) {
          setCoursesList(coursesData);
          const caCourse = coursesData.find(
            (c) => (c.slug.includes('ca') && !c.slug.includes('cma')) || c.title.toLowerCase().startsWith('ca')
          );
          const cmaCourse = coursesData.find(
            (c) => c.slug === 'cma-cost-management-accounting' || (c.slug.includes('cma') && !c.slug.includes('cat'))
          );

          if (caCourse?.video_url && !mapped.ca_youtube_url) {
            mapped.ca_youtube_url = caCourse.video_url;
          }
          if (cmaCourse?.video_url && !mapped.cma_youtube_url) {
            mapped.cma_youtube_url = cmaCourse.video_url;
          }
        }

        setSettings((prev) => ({ ...prev, ...mapped }));
      })
      .catch((e) => console.error(e));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      // 1. Save all settings (including ca_youtube_url and cma_youtube_url) to the settings endpoint
      const settingsPromise = updateAdminSettingsApi(settings);

      // 2. Directly update course records with their respective video walkthrough URLs
      const coursePromises = [];
      const caCourse = coursesList.find(
        (c) => (c.slug.includes('ca') && !c.slug.includes('cma')) || c.title.toLowerCase().startsWith('ca')
      );
      const cmaCourse = coursesList.find(
        (c) => c.slug === 'cma-cost-management-accounting' || (c.slug.includes('cma') && !c.slug.includes('cat'))
      );

      const caId = caCourse?.id || 1;
      const cmaId = cmaCourse?.id || 2;

      if (settings.ca_youtube_url !== undefined) {
        coursePromises.push(updateCourseApi(caId, { video_url: settings.ca_youtube_url.trim() }));
      }
      if (settings.cma_youtube_url !== undefined) {
        coursePromises.push(updateCourseApi(cmaId, { video_url: settings.cma_youtube_url.trim() }));
      }

      await Promise.all([settingsPromise, ...coursePromises]);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl relative z-10">
      
      <div>
        <h1 className="text-2xl font-extrabold text-[#0e2a47]">Website Content & Contact Settings</h1>
        <p className="text-xs text-slate-500 mt-1">
          Update core information displayed across the Biswas Institute landing page.
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-bold relative z-10">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Site settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 relative z-10">
        
        {/* Hero Section Banner Settings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 relative z-10">
          <h3 className="text-base font-extrabold text-[#0e2a47] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> Hero Section Configuration
          </h3>

          <div>
            <label htmlFor="badge_text" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
              Admission Badge Pill
            </label>
            <input
              id="badge_text"
              name="badge_text"
              type="text"
              value={settings.badge_text || ''}
              onChange={(e) => setSettings({ ...settings, badge_text: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
            />
          </div>

          <div>
            <label htmlFor="hero_title" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
              Main Hero Headline
            </label>
            <input
              id="hero_title"
              name="hero_title"
              type="text"
              value={settings.hero_title || ''}
              onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
            />
          </div>

          <div>
            <label htmlFor="hero_subtitle" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
              Hero Subtitle Paragraph
            </label>
            <textarea
              id="hero_subtitle"
              name="hero_subtitle"
              rows={3}
              value={settings.hero_subtitle || ''}
              onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
            />
          </div>
        </div>

        {/* Contact Numbers Settings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 relative z-10">
          <h3 className="text-base font-extrabold text-[#0e2a47] flex items-center gap-2">
            <Phone className="w-5 h-5 text-blue-600" /> Contact Numbers & Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone_number" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
                Call Phone Number
              </label>
              <input
                id="phone_number"
                name="phone_number"
                type="text"
                value={settings.phone_number || ''}
                onChange={(e) => setSettings({ ...settings, phone_number: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
              />
            </div>
            <div>
              <label htmlFor="whatsapp_number" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
                WhatsApp Number
              </label>
              <input
                id="whatsapp_number"
                name="whatsapp_number"
                type="text"
                value={settings.whatsapp_number || ''}
                onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email_address" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
              Official Email Address
            </label>
            <input
              id="email_address"
              name="email_address"
              type="email"
              value={settings.email_address || ''}
              onChange={(e) => setSettings({ ...settings, email_address: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
            />
          </div>
        </div>

        {/* Course Walkthrough Video Settings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 relative z-10">
          <h3 className="text-base font-extrabold text-[#0e2a47] flex items-center gap-2">
            <Video className="w-5 h-5 text-red-600" /> Course Walkthrough Videos (YouTube)
          </h3>
          <p className="text-xs text-slate-500">
            Paste the YouTube video link to be displayed in the video walkthrough player and popup on the course pages.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ca_youtube_url" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
                CA Course YouTube URL
              </label>
              <input
                id="ca_youtube_url"
                name="ca_youtube_url"
                type="url"
                value={settings.ca_youtube_url || ''}
                onChange={(e) => setSettings({ ...settings, ca_youtube_url: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
              />
            </div>
            <div>
              <label htmlFor="cma_youtube_url" className="block text-xs font-bold uppercase text-slate-600 mb-1 cursor-pointer">
                CMA Course YouTube URL
              </label>
              <input
                id="cma_youtube_url"
                name="cma_youtube_url"
                type="url"
                value={settings.cma_youtube_url || ''}
                onChange={(e) => setSettings({ ...settings, cma_youtube_url: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] cursor-text relative z-10 bg-white"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#0e2a47] hover:bg-[#081d33] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-lg transition-all cursor-pointer relative z-10"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Saving Changes...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 text-amber-400" /> Save Settings
            </>
          )}
        </button>

      </form>

    </div>
  );
}
