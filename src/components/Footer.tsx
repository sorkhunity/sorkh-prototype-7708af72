import React from 'react';
import { Sparkles, Shield, Heart, ExternalLink, Terminal } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

export function Footer({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  return (
    <footer className="bg-[#0F172A] border-t border-[#0EA5E9]/20 text-[#F1F5F9] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-indigo-600 flex items-center justify-center text-white shadow">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">باروین (Barvin)</span>
            </div>
            <p className="text-sm text-[#F1F5F9]/70 leading-relaxed">
              پلتفرم پیشرو آموزش Vibe Coding و ساخت اپلیکیشن با هوش مصنوعی برای کارآفرینان و مدیرانی مثل سارا که می‌خواهند بدون کدنویسی ایده‌های خود را زنده کنند.
            </p>
            <div className="pt-2">
              <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide border-s-2 border-[#0EA5E9] ps-3">مسیرهای یادگیری</h4>
            <ul className="space-y-2.5 text-sm text-[#F1F5F9]/70">
              <li><button onClick={() => setActiveTab?.('catalog')} className="hover:text-[#0EA5E9] transition">مبانی Vibe Coding</button></li>
              <li><button onClick={() => setActiveTab?.('catalog')} className="hover:text-[#0EA5E9] transition">استاد پرامپت‌نویسی</button></li>
              <li><button onClick={() => setActiveTab?.('catalog')} className="hover:text-[#0EA5E9] transition">معماری دیتابیس ابری</button></li>
              <li><button onClick={() => setActiveTab?.('sandbox')} className="hover:text-[#0EA5E9] transition">شبیه‌ساز پرامپت هوشمند</button></li>
            </ul>
          </div>

          {/* Persona Focus */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide border-s-2 border-[#0EA5E9] ps-3">پرونده سارا (MVP در ۲ هفته)</h4>
            <ul className="space-y-2.5 text-sm text-[#F1F5F9]/70">
              <li><button onClick={() => setActiveTab?.('dashboard')} className="hover:text-[#0EA5E9] transition">داشبورد اختصاصی پیشرفت</button></li>
              <li><button onClick={() => setActiveTab?.('pricing')} className="hover:text-[#0EA5E9] transition">اشتراک حرفه‌ای ماهانه</button></li>
              <li className="flex items-center gap-2 text-[#0EA5E9] font-medium"><Terminal className="w-4 h-4" /> بدون نیاز به دانش برنامه‌نویسی</li>
              <li className="flex items-center gap-2 text-[#F1F5F9]/80"><Shield className="w-4 h-4 text-emerald-400" /> گواهی معتبر باروین</li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide border-s-2 border-[#0EA5E9] ps-3">شروع تحول دیجیتال</h4>
            <p className="text-xs text-[#F1F5F9]/70">همین امروز با روش Vibe Coding ایده خود را به سرمایه‌گذار ارائه دهید.</p>
            <button 
              onClick={() => setActiveTab?.('catalog')}
              className="w-full bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-white font-bold py-2.5 px-4 rounded-xl text-sm shadow-lg shadow-[#0EA5E9]/30 transition"
            >
              مشاهده دوره‌ها و شروع یادگیری
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#0EA5E9]/20 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F1F5F9]/60">
          <p>© ۱۴۰۴ آکادمی باروین (Barvin Academy). تمامی حقوق محفوظ است.</p>
          <p className="flex items-center gap-1 mt-3 sm:mt-0">
            ساخته شده با عشق برای <span className="text-[#0EA5E9] font-bold">سارا</span> و تمامی رویاپردازان بدون کدنویسی
          </p>
        </div>
      </div>
    </footer>
  );
}
