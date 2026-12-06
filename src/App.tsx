import React from 'react';
import OrganizationServices from './components/OrganizationServices';

export default function App() {
  return (
    <div className="min-h-dvh bg-[#0F172A] text-[#F1F5F9] flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-4">آکادمی باروین (Barvin Academy)</h1>
      <p className="mb-6 text-[#0EA5E9]">تبدیل ایده‌ها به نرم‌افزار بدون کدنویسی با روش Vibe Coding</p>
      <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
    </div>
  );
}
