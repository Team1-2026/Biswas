'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import {
  Sparkles,
  Award,
  GraduationCap,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Star,
  Briefcase,
  UserCheck,
  Building,
  Scale,
  FileSpreadsheet,
  X,
  Mail,
  Phone
} from 'lucide-react';

interface FacultyMember {
  id: number;
  name: string;
  designation: string;
  qualification: string;
  category: 'ca' | 'cma' | 'advisory' | 'law_it';
  categoryLabel: string;
  image: string;
  subjects: string[];
  bio: string;
  rankBadge?: string;
  experience?: string;
}

import { fetchHomeData, fetchPublicFaculties, Faculty, getStorageUrl } from '@/lib/api';

const DEFAULT_FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 1,
    name: 'CA Ullas Parackal FCA',
    designation: 'Founder & Managing Director | Practicing CA',
    qualification: 'FCA, CMA Inter AIR 7',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/faculty1.webp',
    subjects: ['Taxation', 'Costing', 'Financial Management', 'Advanced Accounting'],
    bio: 'Secured All India 7th Rank in CMA Inter. Teaching CA, CMA, and CS students for over 14 years. He is an outstanding authority on Direct & Indirect Tax, Costing, and Corporate Finance.',
    rankBadge: 'AIR 7 Ranker',
    experience: '14+ Years',
  },
  {
    id: 2,
    name: 'Noble C Tresa',
    designation: 'Senior Faculty – IT & Strategic Management',
    qualification: 'M.Sc., MCA, M.Phil',
    category: 'law_it',
    categoryLabel: 'IT & Management',
    image: '/images/faculties/faculty2.webp',
    subjects: ['Information Technology (EIS/IT)', 'Strategic Management (SM)'],
    bio: 'Handles Information Technology & Strategic Management for CA & CMA in a magnificent way. She brings over 13 years of dedicated teaching experience in professional commerce education.',
    experience: '13+ Years',
  },
  {
    id: 3,
    name: 'CA Shemeer FCA',
    designation: 'Senior Faculty | Practicing Chartered Accountant',
    qualification: 'FCA, ICWA Inter AIR 19',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/faculty7.webp',
    subjects: ['Costing', 'Taxation', 'Financial Accounting'],
    bio: 'All India 19th Rank holder for ICWA Inter. Excellent faculty for Cost & Management Accounting, Direct Taxes, and Advanced Financial Accounting.',
    rankBadge: 'AIR 19 Ranker',
    experience: '12+ Years',
  },
  {
    id: 4,
    name: 'CMA Abey M Thomas FCMA',
    designation: 'Senior Faculty | Practicing Cost Accountant',
    qualification: 'FCMA',
    category: 'cma',
    categoryLabel: 'Cost Accountant',
    image: '/images/faculties/faculty4.webp',
    subjects: ['Direct Taxation', 'Indirect Taxation & GST'],
    bio: 'Handles Direct and Indirect Taxes effectively with around 18 years of teaching experience. His real-world practice as a Cost Accountant gives immense practical clarity to students.',
    experience: '18+ Years',
  },
  {
    id: 5,
    name: 'CA Ajith Sivadas',
    designation: 'Senior Faculty & National GST Forum Member',
    qualification: 'ACMA, ACA, CIMA (UK)',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/faculty3.webp',
    subjects: ['Direct Tax', 'Indirect Tax & GST', 'International Taxation'],
    bio: 'Expert faculty for Direct and Indirect Tax, official trainer for executives in top public sector enterprises, and active member of Indirect Taxation & GST Committees in national forums.',
    rankBadge: 'GST Committee Member',
    experience: '16+ Years',
  },
  {
    id: 6,
    name: 'CMA John M Thomas FCMA',
    designation: 'Senior Faculty | Practicing Cost Accountant',
    qualification: 'FCMA',
    category: 'cma',
    categoryLabel: 'Cost Accountant',
    image: '/images/faculties/faculty5.webp',
    subjects: ['Advanced Cost Management (SCM)', 'Strategic Financial Management (SFM)'],
    bio: 'Handles Advanced Cost Management & Strategic Financial Management brilliantly. Has over 18 years of specialized professional coaching experience.',
    experience: '18+ Years',
  },
  {
    id: 7,
    name: 'CA G. Sreekumar FCA',
    designation: 'Senior Faculty | Practicing Chartered Accountant',
    qualification: 'FCA',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/facultyy6.webp',
    subjects: ['Auditing & Assurance', 'Corporate Governance'],
    bio: 'Renowned specialist in Auditing and Standards on Auditing with over 10 years of intensive teaching experience for CA Intermediate and CA Final aspirants.',
    experience: '10+ Years',
  },
  {
    id: 8,
    name: 'CA Shine P Joseph ACA',
    designation: 'Faculty – Auditing & Statutory Compliance | Practicing CA',
    qualification: 'ACA',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/faculty8.webp',
    subjects: ['Auditing & Ethics', 'Corporate Financial Reporting'],
    bio: 'An excellent faculty for Auditing. His extensive practical experience in conducting statutory audits of corporate entities helps students master complex auditing standards easily.',
    experience: '10+ Years',
  },
  {
    id: 9,
    name: 'CA Mayank Jain ACA',
    designation: 'Visiting Faculty (Delhi) & Advisory Board Member',
    qualification: 'ACA',
    category: 'advisory',
    categoryLabel: 'Advisory Board',
    image: '/images/faculties/faculty11.webp',
    subjects: ['Direct Tax', 'Indirect Tax'],
    bio: 'Expert visiting faculty from Delhi and part of our Academic Advisory Board. Handles advanced Direct Tax and Indirect Tax modules with supreme clarity.',
    rankBadge: 'Delhi Visiting Faculty',
    experience: '12+ Years',
  },
  {
    id: 10,
    name: 'CA Divey Mittal ACA',
    designation: 'Visiting Faculty (Delhi) & Advisory Board Member',
    qualification: 'ACA, CA Final AIR 38',
    category: 'advisory',
    categoryLabel: 'Advisory Board',
    image: '/images/faculties/faculty12.webp',
    subjects: ['Financial Reporting (FR)', 'Advanced Accounting'],
    bio: 'Secured 38th All India Rank in CA Final. Expert faculty for Accounting & Financial Reporting. Visiting faculty from Delhi and member of Biswas Academic Advisory Board.',
    rankBadge: 'AIR 38 Ranker',
    experience: '11+ Years',
  },
  {
    id: 11,
    name: 'Adv. Santhosh T LLB',
    designation: 'Faculty – Corporate & Mercantile Laws',
    qualification: 'M.Com, MBA, PGDCA, HDC-Eq, LL.B',
    category: 'law_it',
    categoryLabel: 'Corporate Law',
    image: '/images/faculties/faculty9.webp',
    subjects: ['Corporate Laws', 'Mercantile & Industrial Laws', 'Business Regulations'],
    bio: 'Highly experienced advocate handling Corporate Laws & Mercantile Laws. Has over 25 years of distinguished teaching experience across India and abroad.',
    experience: '25+ Years',
  },
  {
    id: 12,
    name: 'CA Shalu John ACA',
    designation: 'Faculty – Accounting & Auditing | Practicing CA',
    qualification: 'ACA',
    category: 'ca',
    categoryLabel: 'Chartered Accountant',
    image: '/images/faculties/cashalujohn.webp',
    subjects: ['Financial Accounting', 'Auditing'],
    bio: 'Excellent faculty for Financial Accounting and Auditing. She has been mentoring CA and CMA students with high success rates.',
    experience: '8+ Years',
  },
];

export default function FacultyPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedFacultyModal, setSelectedFacultyModal] = useState<FacultyMember | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [apiFaculty, setApiFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublicFaculties().then((serverFaculties: Faculty[]) => {
      if (!serverFaculties || serverFaculties.length === 0) {
        setApiFaculty([]);
        setLoading(false);
        return;
      }

      const normalizeName = (name: string) =>
        name.toLowerCase().replace(/[^a-z0-9]/g, '');

      // Helper to map a server faculty object to rich FacultyMember model
      const mapServerFaculty = (f: Faculty): FacultyMember => {
        const qual = (f.qualification || '').toLowerCase();
        let cat: 'ca' | 'cma' | 'advisory' | 'law_it' = 'ca';
        if (qual.includes('cma') || qual.includes('icwa')) cat = 'cma';
        else if (qual.includes('advocate') || qual.includes('mca') || qual.includes('llb') || f.name.toLowerCase().includes('adv.')) cat = 'law_it';
        else if (f.designation?.toLowerCase().includes('visiting') || f.designation?.toLowerCase().includes('advisory')) cat = 'advisory';

        const cleanKey = normalizeName(f.name);
        const staticMatch = DEFAULT_FACULTY_MEMBERS.find(
          (m) => normalizeName(m.name) === cleanKey ||
            cleanKey.includes(normalizeName(m.name)) ||
            normalizeName(m.name).includes(cleanKey)
        );

        const combinedText = `${f.name} ${f.qualification || ''} ${f.bio || ''} ${f.designation || ''}`.toLowerCase();
        let detectedRankBadge: string | undefined = undefined;
        if (combinedText.includes('air 7') || combinedText.includes('7th rank')) detectedRankBadge = 'AIR 7 Ranker';
        else if (combinedText.includes('air 19') || combinedText.includes('19th rank')) detectedRankBadge = 'AIR 19 Ranker';
        else if (combinedText.includes('air 38') || combinedText.includes('38th rank')) detectedRankBadge = 'AIR 38 Ranker';
        else {
          const airMatch = combinedText.match(/air\s*(\d+)/i) || combinedText.match(/(\d+)(?:st|nd|rd|th)?\s+all\s+india\s+rank/i) || combinedText.match(/all\s+india\s+(\d+)(?:st|nd|rd|th)?\s+rank/i);
          if (airMatch && airMatch[1]) {
            detectedRankBadge = `AIR ${airMatch[1]} Ranker`;
          } else if (combinedText.includes('gst committee')) {
            detectedRankBadge = 'GST Committee Member';
          } else if (combinedText.includes('visiting') && combinedText.includes('delhi')) {
            detectedRankBadge = 'Delhi Visiting Faculty';
          }
        }

        const expMatch = combinedText.match(/(\d+)\+?\s*years?(?:\s+of)?(?:\s+teaching)?\s+experience/i) || combinedText.match(/experience\s+(?:of\s+)?(\d+)\+?\s*years/i);
        const detectedExperience = expMatch ? `${expMatch[1]}+ Years Exp` : undefined;

        let subjects: string[] = [];
        if (staticMatch?.subjects && staticMatch.subjects.length > 0) {
          subjects = staticMatch.subjects;
        } else if (f.bio) {
          const handlesMatch = f.bio.match(/(?:handles|expert for|specialist in|teaching|faculty for)\s+([^.]+)/i);
          if (handlesMatch && handlesMatch[1]) {
            subjects = handlesMatch[1].split(/,|&|\band\b/).map((s) => s.trim()).filter((s) => s.length > 2 && s.length < 35).slice(0, 3);
          }
          if (subjects.length === 0) {
            const firstSentence = f.bio.split(/[.;]/)[0]?.trim();
            if (firstSentence) subjects = [firstSentence.slice(0, 40)];
          }
        }
        if (subjects.length === 0) {
          subjects = ['Professional Coaching'];
        }

        return {
          id: f.id,
          name: f.name,
          designation: f.designation,
          qualification: f.qualification,
          category: staticMatch?.category || cat,
          categoryLabel: staticMatch?.categoryLabel || f.designation,
          image: f.image_url ? getStorageUrl(f.image_url.replace(/https:\/\/biswaseducation\.com\/assets\/img\/faculties\/([^.]+)\.(jpg|webp|png)/, '/images/faculties/$1.webp')) : (staticMatch?.image || '/images/faculties/faculty1.webp'),
          subjects,
          bio: f.bio || staticMatch?.bio || '',
          rankBadge: staticMatch?.rankBadge || detectedRankBadge,
          experience: staticMatch?.experience || detectedExperience,
        };
      };

      // De-duplicate server response by clean name so duplicate entries never show repeatedly
      const seen = new Set<string>();
      const uniqueMapped: FacultyMember[] = [];

      for (const f of serverFaculties) {
        const key = normalizeName(f.name);
        if (!seen.has(key)) {
          seen.add(key);
          uniqueMapped.push(mapServerFaculty(f));
        }
      }

      setApiFaculty(uniqueMapped);
      setLoading(false);
    });
  }, []);

  const allFaculty = apiFaculty;

  const filteredFaculty = activeCategory === 'all'
    ? allFaculty
    : allFaculty.filter((f) => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0c3974] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white text-slate-800 pt-8 pb-16 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">Faculty & Advisory Board</span>
          </div>


          {/* Headline & Subtitle */}
          <div className="max-w-3xl space-y-3 pt-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-[11px] sm:text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> PROMOTED BY PRACTICING CAs & CMAs
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[34px] xl:text-[42px] 2xl:text-5xl font-black leading-tight tracking-tight text-[#0c3974] pt-0.5 break-words">
              Our Ranker Faculty & Advisory Board
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Biswas Institute is promoted and guided by practicing Chartered Accountants, Cost Accountants, and Advocates with decades of teaching experience and proven All-India Rank credentials.
            </p>
          </div>

          {/* Key Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-4xl">
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-[#0c3974]">AIR Rankers</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">On Teaching Panel</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-amber-600">Practicing CAs</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Audit & Tax Experts</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-emerald-600">25+ Yrs Max</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Teaching Experience</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-2xs text-center">
              <span className="block text-xl sm:text-2xl font-black text-[#1d4ed8]">100%</span>
              <span className="text-[11px] text-slate-500 font-bold uppercase">Doubt Clearing Support</span>
            </div>
          </div>

        </div>
      </section>

      {/* Category Filter Nav Bar */}
      <section className="sticky top-16 sm:top-[72px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-1.5 sm:gap-2">
            {[
              { key: 'all', label: 'All Faculty Members' },
              { key: 'ca', label: 'Chartered Accountants (CAs)' },
              { key: 'cma', label: 'Cost Accountants (CMAs)' },
              { key: 'advisory', label: 'Delhi Visiting & Advisory Board' },
              { key: 'law_it', label: 'Law & IT Specialists' },
            ].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`w-full sm:w-auto px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-full font-extrabold text-xs transition-all cursor-pointer text-center ${activeCategory === cat.key
                  ? 'bg-[#0c3974] text-white shadow-md'
                  : 'text-slate-600 bg-slate-50 sm:bg-transparent hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60 sm:border-transparent'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Grid Section */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-roboto text-[#0c3974]">
                {activeCategory === 'all'
                  ? 'Our Esteemed Teaching Faculty'
                  : activeCategory === 'law_it'
                  ? 'Panel: Law & IT'
                  : activeCategory === 'advisory'
                  ? 'Panel: Delhi Visiting & Advisory Board'
                  : `Panel: ${activeCategory.toUpperCase()}`}
              </h2>
              <p className="text-xs text-slate-500 mt-1">Click on any faculty member to view full academic profile and subjects.</p>
            </div>
            <span className="self-start sm:self-auto shrink-0 text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
              {filteredFaculty.length} Educators
            </span>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-500 font-semibold text-sm">
              Loading faculty directory...
            </div>
          ) : filteredFaculty.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-3 shadow-xs">
              <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-base font-bold text-slate-700">Faculty directory is being updated</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Profiles uploaded through the administration will be displayed here shortly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFaculty.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedFacultyModal(member)}
                  className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-5 cursor-pointer relative overflow-hidden"
                >
                  {/* Top Badge Overlay */}
                  {member.rankBadge && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md z-10">
                      {member.rankBadge}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Photo Box */}
                    <div className="relative aspect-square w-32 h-32 mx-auto rounded-3xl overflow-hidden border-2 border-blue-100 bg-slate-100 group-hover:border-[#1d4ed8] transition-colors shadow-inner">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/faculties/faculty1.webp';
                        }}
                      />
                    </div>

                    {/* Name & Designation */}
                    <div className="text-center space-y-1">
                      <h3 className="text-lg font-black text-[#0c3974] group-hover:text-[#1d4ed8] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-xs font-bold text-amber-700 bg-amber-50 inline-block px-3 py-0.5 rounded-full border border-amber-200/60">
                        {member.qualification}
                      </p>
                      <p className="text-xs text-slate-500 font-semibold pt-1">
                        {member.designation}
                      </p>
                    </div>

                    {/* Subjects Pits */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap justify-center gap-1.5">
                      {member.subjects.map((sub, sIdx) => (
                        <span key={sIdx} className="text-[10px] font-extrabold text-blue-800 bg-blue-50/80 border border-blue-100 px-2.5 py-1 rounded-lg">
                          {sub}
                        </span>
                      ))}
                    </div>

                    {/* Bio Preview */}
                    <p className="text-xs text-slate-600 text-center line-clamp-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1d4ed8]">
                    <span>View Full Profile</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Advisory Board Highlight Section */}
      <section className="py-16 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1d4ed8] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Academic Direction & Advisory
            </span>
            <h2 className="text-3xl font-extrabold text-[#0c3974]">
              Combining Academic Rigor with Real-World Audit Practice
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our advisory board ensures that the curriculum is constantly aligned with ICAI and ICMAI exam trends, statutory GST updates, and practical corporate accounting demands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#0c3974]">Practicing CA & CMA Mentors</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Learn directly from partners of active Chartered Accountancy and Cost Audit firms who bring practical audit cases into the classroom.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#0c3974]">Delhi & National Visiting Panel</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visiting faculty from Delhi and national rank holders bring cutting-edge tax and auditing methodologies to our campuses.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#0c3974]">Personal Academic Mentoring</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Small batch sizes, 1-on-1 doubt solving desks, and individual progress monitoring for every student.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Detailed Faculty Profile Modal */}
      {selectedFacultyModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 space-y-5">
            <button
              onClick={() => setSelectedFacultyModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={selectedFacultyModal.image}
                alt={selectedFacultyModal.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-200 shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/faculties/faculty1.webp';
                }}
              />
              <div>
                <h3 className="text-xl font-extrabold text-[#0c3974]">{selectedFacultyModal.name}</h3>
                <div className="flex items-center gap-2 flex-wrap mt-1">
                  <p className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full inline-block">
                    {selectedFacultyModal.qualification}
                  </p>
                  {selectedFacultyModal.rankBadge && (
                    <span className="text-[10px] font-black uppercase tracking-wider text-white bg-amber-500 px-2.5 py-0.5 rounded-full shadow-2xs">
                      {selectedFacultyModal.rankBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-semibold mt-1">{selectedFacultyModal.designation}</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
              <div>
                <span className="font-extrabold text-[#0c3974] block uppercase tracking-wider text-[10px]">Specialized Subjects:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {selectedFacultyModal.subjects.map((s, idx) => (
                    <span key={idx} className="bg-blue-50 text-blue-900 border border-blue-200 font-bold px-2.5 py-1 rounded-lg text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-extrabold text-[#0c3974] block uppercase tracking-wider text-[10px]">Academic Profile & Background:</span>
                <p className="mt-1 leading-relaxed">{selectedFacultyModal.bio}</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                onClick={() => {
                  setSelectedFacultyModal(null);
                  setIsEnquiryOpen(true);
                }}
                className="bg-[#1d4ed8] hover:bg-blue-800 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                Ask Faculty / Enquire Admission <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admission / Enquiry CTA Section */}
      <section className="py-16 bg-[#0c3974] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            Learn From The Best
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Start Your CA & CMA Journey Under Expert Faculty Guidance
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Book a free academic counselling session or attend a demo class with our ranker faculty panel today.
          </p>
          <div>
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="bg-[#0c3974] hover:bg-[#08264d] text-white font-extrabold text-sm px-8 py-4 rounded-2xl shadow-xl transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              Request Free Demo Class & Admission Details <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        preselectedCourse="CA & CMA Faculty Demo Class"
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
