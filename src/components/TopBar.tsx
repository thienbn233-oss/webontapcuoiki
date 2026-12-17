import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types/quiz';

interface TopBarProps {
  activeView: AppView;
  activeHomeSection: 'hero' | 'subjects';
  onNavigate: (view: AppView, section?: 'hero' | 'subjects') => void;
  onQuickStart: () => void;
}

export function TopBar({
  activeView,
  activeHomeSection,
  onNavigate,
  onQuickStart,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isPlaying = activeView === 'PLAYING';

  const navItems: Array<{
    label: string;
    view: AppView;
    section?: 'hero' | 'subjects';
    active: boolean;
  }> = [
    {
      label: 'Trang chủ',
      view: 'HOME',
      section: 'hero',
      active: activeView === 'HOME' && activeHomeSection === 'hero',
    },
    {
      label: 'Môn học',
      view: 'HOME',
      section: 'subjects',
      active: activeView === 'HOME' && activeHomeSection === 'subjects',
    },
    {
      label: 'Bảng xếp hạng',
      view: 'LEADERBOARD',
      active: activeView === 'LEADERBOARD',
    },
    {
      label: 'Thể lệ',
      view: 'RULES',
      active: activeView === 'RULES',
    },
  ];

  const handleNavClick = (view: AppView, section?: 'hero' | 'subjects') => {
    setMobileMenuOpen(false);
    onNavigate(view, section);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('HOME', 'hero')}
          disabled={isPlaying}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md px-1 -ml-1 disabled:opacity-70 cursor-pointer disabled:cursor-default"
        >
          Exam Challenge
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              disabled={isPlaying}
              onClick={() => handleNavClick(item.view, item.section)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                item.active
                  ? 'text-indigo-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-indigo-700"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onQuickStart}
            disabled={isPlaying}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 active:scale-[0.99] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Vào đấu trường
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            disabled={isPlaying}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:opacity-50"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && !isPlaying && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view, item.section)}
              className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onQuickStart();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors"
            >
              Vào đấu trường
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
