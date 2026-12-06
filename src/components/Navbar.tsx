import React from 'react';
import { BookOpen, Terminal, CreditCard, LayoutDashboard, Home, Award, Sparkles, User, CheckCircle2 } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  completedLessonsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, completedLessonsCount }) => {
  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: Home },
    { id: 'catalog', label: 'کاتالوگ دوره‌ها', icon: BookOpen },
    { id: 'dashboard', label: 'داشبورد سارا', icon: LayoutDashboard, badge: '۴۰٪' },
    { id: 'sandbox', label: 'شبیه‌ساز هوش مصنوعی', icon: Terminal },
    { id: 'pricing', label: 'تعرفه‌ها و پلن‌ها', icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#0EA5E9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab?.('home')}>
            <div className="w-12 h-12 rounded-xl bg-[#0EA5E9] flex items-center justify-center shadow-lg shadow-[#0EA5E9]/30 text-[#0F172A] font-black text-2xl">
              ب
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-[#F1F5F9] flex items-center gap-2">
                باروین <span className="text-xs px-2 py-0.5 rounded-full bg-[#0EA5E9]/20 text-[#0EA5E9] font-medium">آکادمی Vibe Coding</span>
              </div>
              <p className="text-xs text-slate-400">ساخت MVP بدون کدنویسی با هوش مصنوعی</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab?.(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#0EA5E9] text-[#0F172A] shadow-md shadow-[#0EA5E9]/20 font-bold'
                      : 'text-slate-300 hover:text-[#F1F5F9] hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && !isActive && (
                    <span className="text-[10px] bg-[#0EA5E9]/20 text-[#0EA5E9] px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Persona & Org Services */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0EA5E9] to-indigo-500 flex items-center justify-center text-[#0F172A] font-bold text-sm">
                س
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-[#F1F5F9]">سارا (مدیر بازاریابی)</div>
                <div className="text-[10px] text-[#0EA5E9] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> هدف: MVP دو هفته‌ای
                </div>
              </div>
            </div>

            <div className="hidden sm:block">
              <OrganizationServices business="Barvin Academy Vibe Coding Platform" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom/Top Nav bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-900/95 border-t border-slate-800 px-2 py-3 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab?.(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isActive ? 'text-[#0EA5E9] font-bold' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
