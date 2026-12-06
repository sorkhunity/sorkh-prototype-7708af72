import React from 'react';
import { BookOpen, Code2, LayoutDashboard, Sparkles, CreditCard, User, LogOut, CheckCircle2 } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  saraProgress: number;
}

export function Navbar({ activeTab, setActiveTab, saraProgress }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#0EA5E9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab?.('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#0EA5E9] to-indigo-500 flex items-center justify-center shadow-lg shadow-[#0EA5E9]/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tight text-white flex items-center gap-2">
              باروین <span className="text-xs px-2 py-0.5 rounded-full bg-[#0EA5E9]/15 text-[#0EA5E9] font-medium border border-[#0EA5E9]/30">Vibe Coding</span>
            </span>
            <span className="text-xs text-[#F1F5F9]/60 block">Barvin Academy</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0F172A] border border-[#0EA5E9]/20 p-1.5 rounded-2xl shadow-inner">
          <button
            onClick={() => setActiveTab?.('home')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'home' 
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30' 
                : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#0EA5E9]/10'
            }`}
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => setActiveTab?.('catalog')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'catalog' 
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30' 
                : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#0EA5E9]/10'
            }`}
          >
            کاتالوگ دوره‌ها
          </button>
          <button
            onClick={() => setActiveTab?.('dashboard')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'dashboard' 
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30' 
                : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#0EA5E9]/10'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            داشبورد سارا
          </button>
          <button
            onClick={() => setActiveTab?.('sandbox')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'sandbox' 
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30' 
                : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#0EA5E9]/10'
            }`}
          >
            <Code2 className="w-4 h-4" />
            شبیه‌ساز هوش مصنوعی
          </button>
          <button
            onClick={() => setActiveTab?.('pricing')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'pricing' 
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30' 
                : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#0EA5E9]/10'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            پلن‌های اشتراک
          </button>
        </nav>

        {/* User Persona Profile Pill & Org Services */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <OrganizationServices business="Barvin Academy Vibe Coding Platform for MVP Builders" />
          </div>
          
          <div 
            onClick={() => setActiveTab?.('dashboard')}
            className="flex items-center gap-3 bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 px-3.5 py-2 rounded-2xl cursor-pointer hover:bg-[#0EA5E9]/20 transition-colors"
            title="پروفایل سارا (مدیر بازاریابی)"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0EA5E9] to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                س
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-[9px] text-white font-bold">
                ✓
              </div>
            </div>
            <div className="hidden sm:block text-start">
              <div className="text-xs font-bold text-white flex items-center gap-1">
                سارا <span className="text-[10px] text-[#0EA5E9] bg-[#0EA5E9]/20 px-1.5 py-0.2 rounded">مدیر بازاریابی</span>
              </div>
              <div className="text-[10px] text-[#F1F5F9]/70 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-[#0EA5E9]" />
                پیشرفت کل: {saraProgress}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around bg-[#0F172A] border-t border-[#0EA5E9]/20 py-2.5 px-2">
        <button
          onClick={() => setActiveTab?.('home')}
          className={`flex flex-col items-center text-xs ${activeTab === 'home' ? 'text-[#0EA5E9]' : 'text-[#F1F5F9]/60'}`}
        >
          <span>خانه</span>
        </button>
        <button
          onClick={() => setActiveTab?.('catalog')}
          className={`flex flex-col items-center text-xs ${activeTab === 'catalog' ? 'text-[#0EA5E9]' : 'text-[#F1F5F9]/60'}`}
        >
          <span>دوره‌ها</span>
        </button>
        <button
          onClick={() => setActiveTab?.('dashboard')}
          className={`flex flex-col items-center text-xs ${activeTab === 'dashboard' ? 'text-[#0EA5E9]' : 'text-[#F1F5F9]/60'}`}
        >
          <span>داشبورد سارا</span>
        </button>
        <button
          onClick={() => setActiveTab?.('sandbox')}
          className={`flex flex-col items-center text-xs ${activeTab === 'sandbox' ? 'text-[#0EA5E9]' : 'text-[#F1F5F9]/60'}`}
        >
          <span>هوش مصنوعی</span>
        </button>
        <button
          onClick={() => setActiveTab?.('pricing')}
          className={`flex flex-col items-center text-xs ${activeTab === 'pricing' ? 'text-[#0EA5E9]' : 'text-[#F1F5F9]/60'}`}
        >
          <span>تعرفه‌ها</span>
        </button>
      </div>
    </header>
  );
}
