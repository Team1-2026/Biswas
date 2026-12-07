'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('biswas_admin_token') : null;
    if (token) {
      window.location.replace('/admin/dashboard');
    } else {
      window.location.replace('/admin/login');
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-sm font-medium">
      Redirecting to Admin Portal...
    </div>
  );
}
