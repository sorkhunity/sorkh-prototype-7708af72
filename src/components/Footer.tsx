import React from 'react';
import { Sparkles, Heart, Shield, Globe, Award } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-[#0EA5E9]/20 text-[#F1F5F9]/80 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0EA5E9] to-indigo-500 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white">آکادمی باروین</span>
          </div>
          <p className="text-sm text-[#F1F5F9]/70 leading-relaxed mb-4">
            باروین (Barvin Academy) پلتفرم پیشرو آموزش Vibe Coding و ساخت نرم‌افزار با هوش مصنوعی برای کارآفرینان، مدیران بازاریابی و افراد بدون دانش برنامه‌نویسی.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#0EA5E9]">
            <Shield className="w-4 h-4" />
            <span>گواهی رسمی و تضمین یادگیری MVP</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider border-b border-[#0EA5E9]/20 pb-2">دسته‌بندی دوره‌ها</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">مبانی Vibe Coding</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">پرامپت‌نویسی پیشرفته مدیران</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">معماری دیتابیس ابری</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">ساخت اپلیکیشن بدون کد</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider border-b border-[#0EA5E9]/20 pb-2">ابزارهای هوشمند</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">شبیه‌ساز پرامپت هوش مصنوعی</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">تولیدکننده ساختار دیتابیس</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">ارزیاب آمادگی MVP</li>
            <li className="hover:text-[#0EA5E9] transition-colors cursor-pointer">منتورینگ هوشمند باروین</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider border-b border-[#0EA5E9]/20 pb-2">پرسونای ویژه</h3>
          <div className="bg-[#F1F5F9]/5 border border-[#0EA5E9]/20 p-3.5 rounded-xl">
            <div className="flex items-center gap-2 text-xs text-white font-bold mb-1">
              <Award className="w-4 h-4 text-[#0EA5E9]" />
              <span>موفقیت مثل سارا</span>
            </div>
            <p className="text-xs text-[#F1F5F9]/70 leading-relaxed">
              سارا (۳۰ ساله، مدیر بازاریابی) توانست در کمتر از ۲ هفته MVP استارتاپ خود را بدون خطی کدنویسی لانچ کند. شما هم می‌توانید!
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-[#0EA5E9]/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F1F5F9]/50">
        <p>© ۱۴۰۳ آکادمی باروین (Barvin Academy). تمامی حقوق محفوظ است.</p>
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          ساخته شده با عشق و هوش مصنوعی برای خلق ایده‌های بزرگ <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        </p>
      </div>
    </footer>
  );
}
