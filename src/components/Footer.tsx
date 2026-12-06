import React from 'react';
import { Sparkles, Shield, Heart, ExternalLink, Terminal } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] border-t border-[#0EA5E9]/20 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-[#0F172A] font-black text-xl">
                ب
              </div>
              <span className="text-xl font-bold text-[#F1F5F9]">آکادمی باروین</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              پلتفرم تخصصی آموزش Vibe Coding و تبدیل سریع ایده‌ها به نرم‌افزار بدون کدنویسی با قدرت هوش مصنوعی.
            </p>
            <div className="text-xs text-[#0EA5E9] font-medium bg-[#0EA5E9]/10 p-2.5 rounded-lg border border-[#0EA5E9]/20">
              پرسونای مرجع: سارا، ۳۰ ساله، مدیر بازاریابی، با هدف خلق MVP در ۲ هفته.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#F1F5F9] mb-4 uppercase tracking-wider">مسیرهای یادگیری</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">مبانی Vibe Coding</a></li>
              <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">استاد پرامپت‌نویسی پیشرفته</a></li>
              <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">معماری دیتابیس بدون کد</a></li>
              <li><a href="#sandbox" className="hover:text-[#0EA5E9] transition-colors">شبیه‌ساز هوش مصنوعی</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold text-[#F1F5F9] mb-4 uppercase tracking-wider">ابزارها و منابع</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#dashboard" className="hover:text-[#0EA5E9] transition-colors">داشبورد شخصی سارا</a></li>
              <li><a href="#pricing" className="hover:text-[#0EA5E9] transition-colors">پلن‌های اشتراک و قیمت‌گذاری</a></li>
              <li><a href="#sandbox" className="hover:text-[#0EA5E9] transition-colors">مخزن پرامپت‌های تست‌شده</a></li>
              <li><span className="text-slate-500 cursor-not-allowed">انجمن هم‌بنیان‌گذاران (به زودی)</span></li>
            </ul>
          </div>

          {/* Organization Directory & Compliance */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#F1F5F9] mb-4 uppercase tracking-wider">شبکه سازمان‌ها و نهادها</h3>
            <p className="text-xs text-slate-400">
              باروین در همکاری و هم‌افزایی با سازمان‌های فناوری و شتاب‌دهنده‌های برتر کشور فعالیت می‌کند.
            </p>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
              <OrganizationServices business="Barvin Academy Vibe Coding Platform" />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© ۱۴۰۳ آکادمی باروین (Barvin Academy). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-[#0EA5E9]" /> گارانتی بازگشت وجه ۷ روزه</span>
            <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#0EA5E9]" /> متد Vibe Coding اختصاصی</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
