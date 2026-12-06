import React, { useState } from 'react';
import { Sparkles, BookOpen, LayoutDashboard, Terminal, CreditCard, User, Menu, X, ArrowLeft, CheckCircle2, Play, Flame, Star, Shield, Cpu, Zap, ChevronLeft, Check } from 'lucide-react';
import OrganizationServices from './OrganizationServices';
import { COURSES, PROMPT_SAMPLES, SUBSCRIPTION_PLANS, Course } from '../data/barvinData';

export function Navbar({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: Sparkles },
    { id: 'catalog', label: 'کاتالوگ دوره‌ها', icon: BookOpen },
    { id: 'dashboard', label: 'داشبورد سارا', icon: LayoutDashboard },
    { id: 'sandbox', label: 'شبیه‌ساز هوش مصنوعی', icon: Terminal },
    { id: 'pricing', label: 'تعرفه پلن‌ها', icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#0EA5E9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab?.('home')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-[#0EA5E9]/30">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">باروین</span>
                <span className="text-xs bg-[#0EA5E9]/20 text-[#0EA5E9] px-2 py-0.5 rounded-full font-bold border border-[#0EA5E9]/30">Barvin Academy</span>
              </div>
              <p className="text-xs text-[#F1F5F9]/60 font-medium">مدرسه تخصصی Vibe Coding</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F1F5F9]/5 p-1.5 rounded-2xl border border-[#0EA5E9]/20">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab?.(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30'
                      : 'text-[#F1F5F9]/80 hover:text-white hover:bg-[#F1F5F9]/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Persona Profile Pill & Org Directory */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-3 bg-[#F1F5F9]/10 border border-[#0EA5E9]/30 px-3.5 py-2 rounded-2xl">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-[#0EA5E9] flex items-center justify-center text-white font-bold text-sm shadow">
                س
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white">سارا (مدیر بازاریابی)</span>
                  <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-bounce" />
                </div>
                <span className="text-[10px] text-[#0EA5E9] font-medium">پیشرفت MVP: ۴۰٪</span>
              </div>
            </div>
            
            <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#F1F5F9]/10 text-white hover:bg-[#F1F5F9]/20 transition"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-[#0EA5E9]/20 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          <div className="flex items-center gap-3 p-3 bg-[#F1F5F9]/10 rounded-xl mb-4">
            <div className="w-10 h-10 rounded-full bg-[#0EA5E9] text-white flex items-center justify-center font-bold">س</div>
            <div>
              <p className="text-sm font-bold text-white">سارا (۳۰ ساله)</p>
              <p className="text-xs text-[#0EA5E9]">مدیر بازاریابی • هدف: ساخت MVP در ۲ هفته</p>
            </div>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${
                  isActive ? 'bg-[#0EA5E9] text-white' : 'text-[#F1F5F9]/80 hover:bg-[#F1F5F9]/10 text-start'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
          
          <div className="pt-2">
            <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
          </div>
        </div>
      )}
    </header>
  );
}
