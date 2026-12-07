'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { getUser, clearToken } from '@/lib/api';
import { LogOut, Rocket, GraduationCap, Eye, User } from 'lucide-react';

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUserState] = useState<any>(null);

  useEffect(() => {
    const updateUser = () => {
      setUserState(getUser());
    };

    updateUser();

    window.addEventListener('lms-auth-change', updateUser);
    window.addEventListener('storage', updateUser);

    return () => {
      window.removeEventListener('lms-auth-change', updateUser);
      window.removeEventListener('storage', updateUser);
    };
  }, [pathname]);

  // Hide global navbar when student is in timed mission cockpit
  if (pathname?.startsWith('/student/mission/')) {
    return null;
  }

  const handleLogout = () => {
    clearToken();
    setUserState(null);
    router.push('/login');
  };

  const isKeithley = user?.username === 'keithley' || user?.studentProfile?.grade_level === 7 || user?.studentProfile?.grade_level === 9;
  const isKids = user?.username === 'an_lake' || user?.studentProfile?.grade_level === 1 || user?.studentProfile?.ui_theme === 'KIDS_ELEMENTARY';
  const logoHref = user?.role === 'TEACHER' ? '/teacher' : user?.role === 'STUDENT' ? '/student' : user?.role === 'PARENT' ? '/parent' : '/login';

  return (
    <nav
      className={`border-b transition-colors duration-200 sticky top-0 z-50 ${
        isKeithley
          ? 'bg-white border-slate-200 text-slate-900'
          : isKids
          ? 'bg-amber-50/95 border-amber-200 text-slate-800 shadow-sm backdrop-blur-md'
          : 'bg-white/95 border-slate-200/80 text-slate-900 shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={logoHref} className="flex items-center space-x-3 group">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isKeithley
                  ? 'bg-slate-900 text-white'
                  : isKids
                  ? 'bg-pink-500 text-white shadow-md transition-transform group-hover:scale-105'
                  : 'bg-blue-600 text-white transition-transform group-hover:scale-105'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">
                {isKeithley ? (
                  <span className="text-slate-900">Keithley Study Hub</span>
                ) : isKids ? (
                  <span className="text-pink-600 font-extrabold font-serif">Vương Quốc Toán Học</span>
                ) : (
                  'LMS 1-on-1 Tutoring'
                )}
              </span>
              <p className="text-xs text-slate-500">
                {isKeithley ? 'Math 7 & Chemistry 9' : 'Gia Sư Cá Nhân Hóa'}
              </p>
            </div>
          </Link>

          {/* Links for Teacher */}
          {user?.role === 'TEACHER' && (
            <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link href="/teacher" className="hover:text-blue-500 transition">
                Tổng quan
              </Link>
              <Link href="/teacher/curriculum" className="hover:text-blue-500 transition">
                Kho bài học
              </Link>
              <Link href="/teacher/assign" className="hover:text-blue-500 transition">
                Lịch giao bài
              </Link>
              <Link href="/teacher/grading" className="hover:text-blue-500 transition text-amber-500 font-semibold">
                Bàn chấm bài
              </Link>
            </div>
          )}

          {/* Links for Student */}
          {user?.role === 'STUDENT' && (
            <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link
                href="/student"
                className={`transition ${isKeithley ? 'text-slate-700 hover:text-slate-950 font-semibold' : 'text-blue-600'}`}
              >
                {isKeithley ? 'Dashboard' : 'Trang học tập'}
              </Link>
            </div>
          )}

          {/* Links for Parent */}
          {user?.role === 'PARENT' && (
            <div className="hidden md:flex items-center space-x-3 text-sm font-medium text-emerald-500">
              <Eye className="w-4 h-4" />
              <span>Chế độ Phụ huynh (Chỉ đọc)</span>
            </div>
          )}

          {/* User profile & Logout */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                {isKids && (
                  <img
                    src="/images/kids/an_lake_princess_avatar.svg"
                    alt="Công chúa An Lake"
                    className="w-9 h-9 rounded-full border-2 border-pink-400 shadow-sm object-cover bg-pink-50"
                  />
                )}
                <div className="text-right">
                  <p className="text-sm font-medium leading-none">{user.fullName || user.username}</p>
                  <span
                    className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      user.role === 'TEACHER'
                        ? 'bg-blue-100 text-blue-800'
                        : user.role === 'STUDENT'
                        ? isKeithley
                          ? 'bg-slate-100 text-slate-700 border border-slate-200'
                          : 'bg-pink-100 text-pink-700'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {user.role === 'TEACHER' ? 'Teacher' : user.role === 'STUDENT' ? (isKeithley ? 'Student' : 'Học sinh') : 'Parent'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-red-600 transition"
                  title={isKeithley ? "Log Out" : "Đăng xuất"}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
