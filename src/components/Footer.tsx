import React from 'react';
import { Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-[#0F172A] font-black text-xl shadow-lg">
                ب
              </div>
              <span className="font-bold text-lg text-[#F1F5F9]">آکادمی باروین</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              پلتفرم تخصصی آموزش Vibe Coding و ساخت اپلیکیشن‌های وب بدون نیاز به دانش برنامه‌نویسی سنتی، ویژه کارآفرینان و مدیران.
            </p>
            <div className="pt-2">
              <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-[#F1F5F9] mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9]"></span>
              دسترسی سریع
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">کاتالوگ دوره‌های Vibe Coding</a></li>
              <li><a href="#sandbox" className="hover:text-[#0EA5E9] transition-colors">شبیه‌ساز پرامپت هوش مصنوعی</a></li>
              <li><a href="#dashboard" className="hover:text-[#0EA5E9] transition-colors">داشبورد پیشرفت سارا</a></li>
              <li><a href="#pricing" className="hover:text-[#0EA5E9] transition-colors">تعرفه‌ها و اشتراک‌های VIP</a></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h4 className="font-bold text-[#F1F5F9] mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9]"></span>
              دوره‌های برتر
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="text-slate-300">مبانی Vibe Coding و خلق MVP (محبوب سارا)</li>
              <li className="text-slate-300">استاد پرامپت‌نویسی پیشرفته بازاریابی</li>
              <li className="text-slate-300">معماری دیتابیس‌های ابری بدون SQL</li>
              <li className="text-slate-300">استقرار و انتشار سریع روی هاست ابری</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="font-bold text-[#F1F5F9] mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9]"></span>
              ارتباط با آکادمی
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                <span>تهران، برج فناوری نوآوری باروین</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-[#0EA5E9]" />
                <span>support@barvin.academy</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-[#0EA5E9]" />
                <span>۰۲۱-۸۸۷۷۶۶۵۵</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© ۱۴۰۳ آکادمی باروین (Barvin Academy). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-1">
            <span>ساخته شده با عشق برای</span>
            <span className="text-[#0EA5E9] font-bold">سارا و جامعه کارآفرینان ایران</span>
            <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
