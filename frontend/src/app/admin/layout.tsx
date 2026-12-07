'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Inbox,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  User,
  Menu,
  X,
  Clock,
  Image as ImageIcon,
  Video,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === '/admin/login' || pathname?.startsWith('/admin/login');

  // Session check and event listener for auth changes
  useEffect(() => {
    setMounted(true);
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('biswas_admin_token') : null;
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('biswas_admin_user') : null;

    setToken(storedToken);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }

    if (!isLoginPage && !storedToken) {
      window.location.replace('/admin/login');
      return;
    }

    const handleAuthChange = () => {
      const t = localStorage.getItem('biswas_admin_token');
      const u = localStorage.getItem('biswas_admin_user');
      setToken(t);
      if (u) {
        try {
          setUser(JSON.parse(u));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      if (!isLoginPage && !t) {
        window.location.replace('/admin/login');
      }
    };

    window.addEventListener('storage', handleAuthChange);
    window.addEventListener('biswas_auth_change', handleAuthChange);
    return () => {
      window.removeEventListener('storage', handleAuthChange);
      window.removeEventListener('biswas_auth_change', handleAuthChange);
    };
  }, [isLoginPage, router]);

  // Automatically close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Automatically close mobile menu on resize to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!mounted || !token) {
    return (
      <div className="min-h-screen bg-[#081d33] flex flex-col items-center justify-center text-white text-sm font-medium gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <span>Verifying Session...</span>
        </div>
        <Link
          href="/admin/login"
          className="text-xs text-blue-300 hover:text-white underline mt-2"
        >
          Click here to Sign In
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('biswas_admin_token');
    localStorage.removeItem('biswas_admin_user');
    window.dispatchEvent(new Event('biswas_auth_change'));
    window.location.href = '/admin/login';
  };

  const navItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Enquiries & Leads', href: '/admin/enquiries', icon: Inbox },
    { label: 'Manage Faculty', href: '/admin/faculty', icon: User },
    { label: 'Batches & Timings', href: '/admin/ca-batches', icon: Clock },
    { label: 'Demo Classes', href: '/admin/demo-classes', icon: Video },
    { label: 'Manage Gallery', href: '/admin/gallery', icon: ImageIcon },
    { label: 'Site Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row antialiased relative">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-[#0e2a47] text-white shrink-0 flex-col justify-between hidden md:flex border-r border-blue-900 relative z-20">
        <div>
          {/* Logo Header */}
          <div className="h-20 flex items-center gap-3 px-6 border-b border-blue-900/80">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-[#0e2a47] font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight">
                BISWAS <span className="text-amber-400">ADMIN</span>
              </span>
              <span className="text-[9px] font-semibold text-blue-200 tracking-widest uppercase">
                Control Panel
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer relative z-10 ${
                    isActive
                      ? 'bg-[#1d4ed8] text-white shadow-md'
                      : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <IconComp className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom User info & External Link */}
        <div className="p-4 border-t border-blue-900/80 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-xs font-semibold text-amber-400 hover:text-amber-300 p-2.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-xs font-bold text-white truncate">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] text-blue-200 truncate">{user?.email || 'admin@biswasinstitute.com'}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 rounded-lg text-slate-300 hover:text-red-400 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-30 bg-[#0e2a47] text-white border-b border-blue-900 px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight">
              BISWAS <span className="text-amber-400">ADMIN</span>
            </span>
            <span className="text-[9px] text-blue-200 uppercase font-semibold">
              {navItems.find((n) => n.href === pathname)?.label || 'Dashboard'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="text-[11px] font-bold text-amber-400 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 cursor-pointer"
          >
            View Site
          </Link>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-slate-300 hover:text-rose-300 cursor-pointer"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu (only rendered when open and on mobile) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col pt-16">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs cursor-pointer"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="bg-[#0e2a47] border-b border-blue-900 p-4 space-y-2 shadow-2xl relative z-10 animate-in slide-in-from-top-4 duration-200">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1d4ed8] text-white shadow-md'
                        : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-blue-900/80 flex items-center justify-between text-xs text-blue-200">
              <span className="font-bold">{user?.email || 'admin@biswasinstitute.com'}</span>
              <button
                onClick={handleLogout}
                className="text-amber-400 hover:text-amber-300 font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Desktop Top Navbar Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 hidden md:flex items-center justify-between shadow-xs relative z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {navItems.find((n) => n.href === pathname)?.label || 'Dashboard'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] hover:text-[#0e2a47] bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 cursor-pointer"
            >
              View Site <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </header>

        {/* Content Children */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto min-w-0 relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
