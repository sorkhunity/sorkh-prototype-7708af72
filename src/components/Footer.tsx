import React from 'react';
import { Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0F172A] text-[#F1F5F9]/80 py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-[#0EA5E9] text-white">
              <Sparkles className="size-5" />
            </div>
            <span className="text-lg font-bold text-white">باروین اکادمی</span>
          </div>
          <p className="text-xs leading-6 text-[#F1F5F9]/70">
            پلتفرم پیشروی آموزش Vibe Coding و ساخت نرم‌افزار بدون نیاز به دانش برنامه‌نویسی برای مدیران، بازاریابان و کارآفرینان.
          </p>
          <div className="flex items-center gap-3 text-xs text-[#0EA5E9]">
            <span className="inline-flex items-center gap-1"><ShieldCheck className="size-4" /> گواهینامه معتبر پایان دوره</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">دسترسی سریع</h3>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">کاتالوگ دوره‌های Vibe Coding</a></li>
            <li><a href="#sandbox" className="hover:text-[#0EA5E9] transition-colors">شبیه‌ساز پرامپت هوش مصنوعی</a></li>
            <li><a href="#dashboard" className="hover:text-[#0EA5E9] transition-colors">داشبورد پیشرفت یادگیری سارا</a></li>
            <li><a href="#pricing" className="hover:text-[#0EA5E9] transition-colors">پلن‌های اشتراک و قیمت‌گذاری</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">تماس و پشتیبانی</h3>
          <ul className="space-y-3 text-xs text-[#F1F5F9]/70">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-[#0EA5E9]" />
              <span>support@barvin.academy</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-[#0EA5E9]" />
              <span>۰۲۱-۸۸۷۷۶۶۵۵ (پشتیبانی ۲۴ ساعته)</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-[#0EA5E9]" />
              <span>تهران، خیابان ولیعصر، برج فناوری باروین</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
          <h3 className="text-sm font-semibold text-white mb-2">خبرنامه هوش مصنوعی</h3>
          <p className="text-xs text-[#F1F5F9]/70 mb-3">آخرین تکنیک‌های Vibe Coding را هفتگی دریافت کنید.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert('با موفقیت در خبرنامه باروین ثبت‌نام شدید!'); }} className="space-y-2">
            <input 
              type="email" 
              required 
              placeholder="ایمیل شما..." 
              className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs text-white placeholder-[#F1F5F9]/40 focus:border-[#0EA5E9] focus:outline-none"
            />
            <button 
              type="submit" 
              className="w-full rounded-lg bg-[#0EA5E9] py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0EA5E9]/90 transition-colors"
            >
              عضویت در خبرنامه
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F1F5F9]/60">
        <p>© ۱۴۰۳ باروین اکادمی (Barvin Academy). تمامی حقوق محفوظ است.</p>
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          طراحی‌شده با <Heart className="size-3.5 text-rose-500 fill-rose-500" /> برای توانمندسازی سارا و مدیران آینده.
        </p>
      </div>
    </footer>
  );
};
