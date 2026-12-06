import React, { useState, useEffect } from 'react';
import OrganizationServices from './components/OrganizationServices';
import { COURSES, PROMPT_SAMPLES, SUBSCRIPTION_PLANS, Course, PromptItem, SubscriptionPlan, COURSE_LEVEL_LABELS } from './data/barvinData';
import { 
  Sparkles, Code2, BookOpen, User, CreditCard, PlayCircle, CheckCircle2, 
  Search, Filter, Star, Clock, ArrowRight, ShieldCheck, Zap, Terminal, 
  Bookmark, Check, AlertCircle, Heart, Share2, Award, ChevronLeft, Menu, X, ExternalLink
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'catalog' | 'dashboard' | 'player' | 'sandbox' | 'pricing'>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('vibe-101');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('l-2');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  
  // Interactive state for Sarah
  const [coursesState, setCoursesState] = useState<Course[]>(COURSES);
  const [promptsState, setPromptsState] = useState<PromptItem[]>(PROMPT_SAMPLES);
  const [newPromptText, setNewPromptText] = useState('');
  const [newPromptTitle, setNewPromptTitle] = useState('');
  const [sandboxOutput, setSandboxOutput] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync route hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['home', 'catalog', 'dashboard', 'player', 'sandbox', 'pricing'].includes(hash)) {
        setCurrentTab(hash as any);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (tab: 'home' | 'catalog' | 'dashboard' | 'player' | 'sandbox' | 'pricing', courseId?: string) => {
    setCurrentTab(tab);
    if (courseId) setSelectedCourseId(courseId);
    window.location.hash = `#/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setCoursesState(prev => prev.map(c => {
      if (c.id !== courseId) return c;
      let completedCount = 0;
      let totalLessons = 0;
      const updatedModules = c.modules.map(m => ({
        ...m,
        lessons: m.lessons.map(l => {
          totalLessons++;
          const isDone = l.id === lessonId ? !l.completed : l.completed;
          if (isDone) completedCount++;
          return { ...l, completed: isDone };
        })
      }));
      const newProgress = Math.round((completedCount / (totalLessons || 1)) * 100);
      showToast(`وضعیت درس به‌روزرسانی شد. پیشرفت جدید دوره: ${newProgress}%`);
      return {
        ...c,
        progress: newProgress,
        modules: updatedModules
      };
    }));
  };

  const handleRunSandbox = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromptText.trim()) return;
    setIsGenerating(true);
    setSandboxOutput('');
    setTimeout(() => {
      setIsGenerating(false);
      const generated = \`// خروجی تولید شده توسط هوش مصنوعی باروین برای پرامپت سارا:\n// پرامپت: "\${newPromptText}"\n\nexport default function DynamicMVPComponent() {\n  return (\n    <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-sky-500/30 shadow-2xl">\n      <h3 className="text-xl font-bold text-sky-400 mb-2">🚀 خروجی موفق Vibe Coding</h3>\n      <p className=\"text-slate-300 text-sm mb-4\">این کامپوننت مستقیماً از توصیف متنی شما تولید شد.</p>\n      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto">\n        {`<div>\\n  <header class='p-4 bg-sky-950/40'>محصول MVP سارا</header>\\n  <main class='p-6'>داده‌ها و فرانت‌اند متصل شدند!</main>\\n</div>`}\n      </div>\n    </div>\n  );\n}\`;
      setSandboxOutput(generated);
      const newItem: PromptItem = {
        id: \`custom-\${Date.now()}\`,
        title: newPromptTitle.trim() || 'پرامپت سفارشی سارا',
        category: 'سفارشی هوش مصنوعی',
        prompt: newPromptText,
        outputPreview: generated.slice(0, 120) + '...',
        likes: 1
      };
      setPromptsState([newItem, ...promptsState]);
      showToast('کد و رابط کاربری با موفقیت توسط هوش مصنوعی ساخته شد!');
    }, 1200);
  };

  const activeCourse = coursesState.find(c => c.id === selectedCourseId) || coursesState[0];

  return (
    <div className="min-h-dvh bg-[#0F172A] text-[#F1F5F9] font-sans selection:bg-[#0EA5E9] selection:text-white pb-20">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 bg-[#0EA5E9] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce border border-white/20">
          <Sparkles className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header & Navigation */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#0EA5E9] to-sky-400 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white font-black text-xl">
              ب
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                باروین <span className="text-xs px-2 py-0.5 rounded-full bg-[#0EA5E9]/20 text-[#0EA5E9] border border-[#0EA5E9]/30">Vibe AI</span>
              </span>
              <span className="text-xs text-slate-400 block">Barvin Academy</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
            <button 
              onClick={() => navigateTo('home')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${currentTab === 'home' ? 'bg-[#0EA5E9] text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              صفحه اصلی
            </button>
            <button 
              onClick={() => navigateTo('catalog')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${currentTab === 'catalog' ? 'bg-[#0EA5E9] text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              کاتالوگ دوره‌ها
            </button>
            <button 
              onClick={() => navigateTo('dashboard')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${currentTab === 'dashboard' ? 'bg-[#0EA5E9] text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              داشبورد سارا
            </button>
            <button 
              onClick={() => navigateTo('sandbox')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${currentTab === 'sandbox' ? 'bg-[#0EA5E9] text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              شبیه‌ساز هوش مصنوعی
            </button>
            <button 
              onClick={() => navigateTo('pricing')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${currentTab === 'pricing' ? 'bg-[#0EA5E9] text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              تعرفه‌ها و پلن‌ها
            </button>
          </nav>

          {/* Persona Widget & Mobile menu trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-slate-900 px-3.5 py-2 rounded-2xl border border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow">
                س
              </div>
              <div className="text-start">
                <div className="text-xs font-bold text-white">سارا (مدیر بازاریابی)</div>
                <div className="text-[10px] text-sky-400">پیشرفت MVP: ۴۰٪</div>
              </div>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
              aria-label="منوی ناوبری"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-2 animate-fadeIn">
            <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-xl mb-3 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center font-bold text-white">
                س
              </div>
              <div>
                <div className="text-sm font-bold text-white">سارا (مدیر بازاریابی)</div>
                <div className="text-xs text-sky-400">هدف: ساخت MVP با هوش مصنوعی در ۲ هفته</div>
              </div>
            </div>
            <button onClick={() => navigateTo('home')} className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800">صفحه اصلی</button>
            <button onClick={() => navigateTo('catalog')} className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800">کاتالوگ دوره‌ها</button>
            <button onClick={() => navigateTo('dashboard')} className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800">داشبورد سارا</button>
            <button onClick={() => navigateTo('sandbox')} className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" /> شبیه‌ساز هوش مصنوعی
            </button>
            <button onClick={() => navigateTo('pricing')} className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800">تعرفه‌ها و پلن‌ها</button>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* ==================== 1. HOME VIEW ==================== */}
        {currentTab === 'home' && (
          <div className="space-y-16 animate-fadeIn">
            
            {/* Hero Section (Image-led) */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 border border-slate-800 shadow-2xl p-6 sm:p-12 lg:p-16">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img 
                  src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                  alt="تکنولوژی Vibe Coding" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6 text-start">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30 text-xs font-semibold">
                    <Sparkles className="w-4 h-4" /> روش نوین Vibe Coding بدون نیاز به خطی کد
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                    تبدیل ایده‌ها به نرم‌افزار با هوش مصنوعی؛ دقیقاً مثل <span className="text-[#0EA5E9]">سارا</span>!
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                    سارا ۳۰ ساله و مدیر بازاریابی است. او بدون دانش برنامه‌نویسی و با بودجه‌ای محدود، ایده کسب‌وکار خود را تنها در ۲ هفته به یک MVP عملیاتی تبدیل کرد. شما هم می‌توانید!
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => navigateTo('catalog')}
                      className="px-8 py-4 rounded-2xl bg-[#0EA5E9] hover:bg-sky-400 text-white font-bold shadow-lg shadow-sky-500/25 flex items-center gap-3 transition-all hover:scale-105"
                    >
                      <span>شروع یادگیری مبانی Vibe Coding</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => navigateTo('sandbox')}
                      className="px-6 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-2.5 transition-all"
                    >
                      <Terminal className="w-5 h-5 text-sky-400" />
                      <span>تست شبیه‌ساز پرامپت</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800">
                    <div>
                      <div className="text-2xl font-black text-white">۲ هفته</div>
                      <div className="text-xs text-slate-400">زمان ساخت MVP</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white">۱۰۰٪</div>
                      <div className="text-xs text-slate-400">بدون نیاز به کدنویسی</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white">۴.۹ ⭐</div>
                      <div className="text-xs text-slate-400">رضایت کاربران</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
                    <img 
                      src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                      alt="سارا در حال توسعه MVP" 
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                      <span className="text-xs font-bold text-sky-400 mb-1">داستان موفقیت سارا</span>
                      <h4 className="text-lg font-bold text-white">از ایده تا نرم‌افزار با چند پرامپت هوشمند</h4>
                      <p className="text-xs text-slate-300 mt-1">«فکر نمی‌کردم بدون یک خط کد بتوانم داشبورد و دیتابیس استارتاپم را بالا بیاورم.»</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Courses Section */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">دوره‌های تخصصی Vibe Coding</h2>
                  <p className="text-slate-400 text-sm mt-1">مسیرهای یادگیری عملی برای راه‌اندازی سریع محصول</p>
                </div>
                <button 
                  onClick={() => navigateTo('catalog')}
                  className="text-sm font-bold text-[#0EA5E9] hover:text-sky-400 flex items-center gap-1.5"
                >
                  <span>مشاهده همه دوره‌ها</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coursesState.map(course => (
                  <div 
                    key={course.id}
                    className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-[#0EA5E9]/50 transition-all duration-300 flex flex-col shadow-xl group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={course.coverImage} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 start-3">
                        <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-bold text-sky-400 border border-slate-700">
                          {COURSE_LEVEL_LABELS[course.level]}
                        </span>
                      </div>
                      <div className="absolute bottom-3 end-3">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-xs font-bold text-white flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-sky-400" />
                          {course.duration}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                          <span>مدرس: {course.instructor}</span>
                          <span className="flex items-center gap-1 text-amber-400 font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            {course.rating}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                          {course.title}
                        </h3>
                        <p className="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                          {course.subtitle}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-slate-800">
                        {course.progress > 0 && (
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-400">پیشرفت دوره</span>
                              <span className="font-bold text-sky-400">{course.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-[#0EA5E9] h-full rounded-full transition-all duration-500" style={{ width: \`\${course.progress}%\` }}></div>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => {
                              setSelectedCourseId(course.id);
                              navigateTo('player');
                            }}
                            className="flex-1 py-3 rounded-xl bg-[#0EA5E9] hover:bg-sky-400 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>{course.progress > 0 ? 'ادامه یادگیری' : 'شروع دوره'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Persona Sarah Showcase Banner */}
            <div className="bg-gradient-to-r from-sky-950/60 to-slate-900 border border-sky-500/30 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center shrink-0 shadow-xl text-3xl font-black text-white">
                س
              </div>
              <div className="space-y-3 text-start flex-1">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">مسیر تخصصی سارا (مدیر بازاریابی)</span>
                <h3 className="text-2xl font-black text-white">چطور بدون دانش فنی، محصول خود را بازارایابی و عرضه کنیم؟</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  با استفاده از دوره مبانی Vibe Coding و ابزارهای هوش مصنوعی باروین، سارا توانست در کمتر از ۱۴ روز ایده استارتاپی خود را پیاده‌سازی کند. حالا نوبت شماست که موانع فنی را دور بزنید.
                </p>
              </div>
              <button 
                onClick={() => navigateTo('dashboard')}
                className="px-6 py-3.5 rounded-2xl bg-white text-slate-950 font-bold hover:bg-sky-100 transition-all shrink-0 shadow-lg"
              >
                مشاهده داشبورد سارا
              </button>
            </div>

          </div>
        )}

        {/* ==================== 2. COURSE CATALOG VIEW ==================== */}
        {currentTab === 'catalog' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1">
                <BookOpen className="w-4 h-4" /> کاتالوگ جامع دوره‌های باروین
              </div>
              <h1 className="text-3xl font-black text-white">یادگیری مهارت‌های نسل جدید با Vibe Coding</h1>
              <p className="text-slate-400 text-sm mt-1">دوره‌های تخصصی ساخت نرم‌افزار، پرامپت‌نویسی و معماری دیتابیس ابری</p>
            </div>

            {/* Filters Bar */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="جستجو در نام دوره، مدرس..." 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl ps-10 pe-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs">
                  <Filter className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-slate-400">سطح دوره:</span>
                  <select 
                    value={levelFilter}
                    onChange={e => setLevelFilter(e.target.value)}
                    className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-slate-900">همه سطوح</option>
                    <option value="beginner" className="bg-slate-900">مقدماتی</option>
                    <option value="intermediate" className="bg-slate-900">متوسط</option>
                    <option value="advanced" className="bg-slate-900">پیشرفته</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400">دسته‌بندی:</span>
                  <select 
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                    className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-slate-900">همه دسته‌ها</option>
                    <option value="vibe_coding" className="bg-slate-900">Vibe Coding</option>
                    <option value="ai_tools" className="bg-slate-900">هوش مصنوعی</option>
                    <option value="database" className="bg-slate-900">دیتابیس</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {coursesState
                .filter(c => {
                  const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
                  const matchLevel = levelFilter === 'all' || c.level === levelFilter;
                  const matchCategory = categoryFilter === 'all' || c.category === categoryFilter;
                  return matchSearch && matchLevel && matchCategory;
                })
                .map(course => (
                  <div 
                    key={course.id}
                    className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-[#0EA5E9]/50 transition-all duration-300 flex flex-col shadow-xl group"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img 
                        src={course.coverImage} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 start-3">
                        <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-bold text-sky-400 border border-slate-700">
                          {COURSE_LEVEL_LABELS[course.level]}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                          <span>مدرس: {course.instructor}</span>
                          <span className="flex items-center gap-1 text-amber-400 font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            {course.rating}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                        <div className="text-xs text-slate-400 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-sky-400" />
                          <span>{course.duration}</span>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            navigateTo('player');
                          }}
                          className="px-5 py-2.5 rounded-xl bg-[#0EA5E9] hover:bg-sky-400 text-white font-bold text-sm shadow-md transition-all flex items-center gap-1.5"
                        >
                          <PlayCircle className="w-4 h-4" />
                          <span>ورود به دوره</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==================== 3. SARAH'S DASHBOARD VIEW ==================== */}
        {currentTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* User Greeting & Stats Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center font-black text-3xl text-white shadow-xl">
                  س
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-black text-white">داشبورد اختصاصی سارا</h1>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">اشتراک حرفه‌ای</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">مدیر بازاریابی و خالق استارتاپ — هدف: ساخت کامل MVP در ۲ هفته</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div className="text-center px-4">
                  <div className="text-2xl font-black text-sky-400">۴۰٪</div>
                  <div className="text-xs text-slate-400 mt-0.5">پیشرفت کلی MVP</div>
                </div>
                <div className="w-px h-10 bg-slate-800"></div>
                <div className="text-center px-4">
                  <div className="text-2xl font-black text-white">۵ روز</div>
                  <div className="text-xs text-slate-400 mt-0.5">رگه فعالیت مداوم</div>
                </div>
              </div>
            </div>

            {/* Progress & Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-white">دوره فعال: مبانی Vibe Coding</h2>
                      <p className="text-xs text-slate-400 mt-0.5">وضعیت پیشرفت ماژول‌ها و درس‌های طی شده توسط سارا</p>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedCourseId('vibe-101');
                        navigateTo('player');
                      }}
                      className="px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-sky-400 text-white text-xs font-bold transition-all"
                    >
                      ادامه پخش ویدیو
                    </button>
                  </div>

                  <div className="space-y-4">
                    {coursesState.find(c => c.id === 'vibe-101')?.modules.map(module => (
                      <div key={module.id} className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold text-white">
                          <span>{module.title}</span>
                          <span className="text-slate-400 font-normal">{module.duration}</span>
                        </div>
                        <div className="space-y-2">
                          {module.lessons.map(lesson => (
                            <div key={lesson.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                              <div className="flex items-center gap-3">
                                <button 
                                  onClick={() => toggleLessonComplete('vibe-101', lesson.id)}
                                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${lesson.completed ? 'bg-emerald-500 text-white' : 'border border-slate-600 hover:border-sky-400'}`}
                                  aria-label="تکمیل درس"
                                >
                                  {lesson.completed && <Check className="w-3.5 h-3.5" />}
                                </button>
                                <span className={\`text-xs \${lesson.completed ? 'text-slate-400 line-through' : 'text-slate-200 font-medium'}\`}>
                                  {lesson.title}
                                </span>
                              </div>
                              <span className="text-[11px] text-slate-500">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar stats & quick actions */}
              <div className="space-y-6">
                <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-sky-400" />
                    دستاوردها و گواهینامه‌ها
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold">
                        🏆
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">نشان خالق MVP</div>
                        <div className="text-[10px] text-slate-400">تکمیل ماژول اول و طراحی فرانت‌اند</div>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                        ⚡
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">استاد پرامپت‌نویسی</div>
                        <div className="text-[10px] text-slate-400">اجرای بیش از ۱۰ پرامپت موفق در سندباکس</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-sky-400" />
                    ابزارهای سریع سارا
                  </h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => navigateTo('sandbox')}
                      className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 flex items-center justify-between transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-sky-400" /> شبیه‌ساز پرامپت هوش مصنوعی
                      </span>
                      <ChevronLeft className="w-4 h-4 text-slate-500" />
                    </button>
                    <button 
                      onClick={() => navigateTo('pricing')}
                      className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 flex items-center justify-between transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-sky-400" /> مدیریت اشتراک و پلن‌ها
                      </span>
                      <ChevronLeft className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== 4. LESSON PLAYER VIEW ==================== */}
        {currentTab === 'player' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-xs font-bold text-sky-400">{activeCourse.title}</span>
                <h1 className="text-xl font-black text-white mt-0.5">پخش‌کننده ویدیو و سرفصل‌های آموزشی</h1>
              </div>
              <button 
                onClick={() => navigateTo('dashboard')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
              >
                بازگشت به داشبورد سارا
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Video Player Area */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
                  <div className="relative aspect-video bg-black flex items-center justify-center">
                    <video 
                      controls 
                      poster={activeCourse.coverImage}
                      className="w-full h-full object-cover"
                      src="https://www.w3schools.com/html/mov_bbb.mp4"
                    >
                      مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                    </video>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold border border-sky-500/20">درس فعلی</span>
                      <span className="text-xs text-slate-400">مدت: ۱۵ دقیقه</span>
                    </div>
                    <h2 className="text-xl font-bold text-white">مفهوم پرامپت‌نویسی ساختاری برای هوش مصنوعی</h2>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      در این درس سارا می‌آموزد چطور درخواست‌های زبانی خود را به دستیارهای هوش مصنوعی به گونه‌ای بنویسد که دقیقاً خروجی فرانت‌اند و دیتابیس مورد نظر تولید شود.
                    </p>
                  </div>
                </div>
              </div>

              {/* Modules & Lessons Sidebar */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-base font-bold text-white">سرفصل‌های دوره</h3>
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pe-2">
                    {activeCourse.modules.map(module => (
                      <div key={module.id} className="space-y-2">
                        <div className="text-xs font-bold text-sky-400 px-1">{module.title}</div>
                        <div className="space-y-1.5">
                          {module.lessons.map(lesson => (
                            <div 
                              key={lesson.id}
                              onClick={() => setSelectedLessonId(lesson.id)}
                              className={\`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between \${selectedLessonId === lesson.id ? 'bg-[#0EA5E9]/10 border-[#0EA5E9]' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}\` }
                            >
                              <div className="flex items-center gap-2.5">
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLessonComplete(activeCourse.id, lesson.id);
                                  }}
                                  className={\`w-4 h-4 rounded flex items-center justify-center \${lesson.completed ? 'bg-emerald-500 text-white' : 'border border-slate-600'}\` }
                                  aria-label="تکمیل درس"
                                >
                                  {lesson.completed && <Check className="w-3 h-3" />}
                                </button>
                                <span className="text-xs text-slate-200 font-medium line-clamp-1">{lesson.title}</span>
                              </div>
                              <span className="text-[10px] text-slate-500 shrink-0">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== 5. AI SANDBOX SIMULATOR ==================== */}
        {currentTab === 'sandbox' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1">
                <Sparkles className="w-4 h-4" /> آزمایشگاه پرامپت هوش مصنوعی باروین (AI Sandbox)
              </div>
              <h1 className="text-3xl font-black text-white">تست زنده پرامپت‌های Vibe Coding</h1>
              <p className="text-slate-400 text-sm mt-1">توضیح دهید چه می‌خواهید؛ هوش مصنوعی کد، فرانت‌اند و ساختار دیتابیس شما را می‌سازد.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Prompt Input Form */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-sky-400" />
                    ورودی پرامپت سارا
                  </h2>

                  <form onSubmit={handleRunSandbox} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300 block">عنوان پرامپت</label>
                      <input 
                        type="text"
                        value={newPromptTitle}
                        onChange={e => setNewPromptTitle(e.target.value)}
                        placeholder="مثلاً: طراحی بخش احراز هویت کاربران"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300 block">توضیح یا پرامپت زبانی برای هوش مصنوعی</label>
                      <textarea 
                        rows={4}
                        value={newPromptText}
                        onChange={e => setNewPromptText(e.target.value)}
                        placeholder="مثال برای سارا: یک فرم ثبت‌نام مدرن با اعتبارسنجی ایمیل و دکمه ورود با گوگل بنویس..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-sky-500"
                        required
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={isGenerating}
                      className="w-full py-4 rounded-2xl bg-[#0EA5E9] hover:bg-sky-400 text-white font-bold shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>هوش مصنوعی در حال تولید کد...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          <span>اجرا و تولید ساختار Vibe Coding</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Sample prompt chips */}
                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <span className="text-xs font-bold text-slate-400 block">یا انتخاب پرامپت‌های نمونه تست شده توسط سارا:</span>
                    <div className="flex flex-wrap gap-2">
                      {promptsState.map(sample => (
                        <button 
                          key={sample.id}
                          type="button"
                          onClick={() => {
                            setNewPromptTitle(sample.title);
                            setNewPromptText(sample.prompt);
                            setSandboxOutput(sample.outputPreview);
                          }}
                          className="text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 px-3.5 py-2 rounded-xl border border-slate-800 transition-all text-start"
                        >
                          {sample.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Output Preview */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Code2 className="w-5 h-5 text-sky-400" />
                        خروجی زنده شبیه‌ساز
                      </h2>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">آماده استقرار</span>
                    </div>

                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 font-mono text-xs text-sky-300 min-h-[240px] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {sandboxOutput || '// خروجی هوش مصنوعی پس از ارسال پرامپت در این قسمت نمایش داده خواهد شد...'}
                    </div>
                  </div>

                  {sandboxOutput && (
                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-xs text-slate-400">تولید شده برای حساب سارا</span>
                      <button 
                        onClick={() => showToast('کد و کامپوننت با موفقیت در پروژه ذخیره شد!')}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                      >
                        ذخیره در پروژه MVP
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== 6. PRICING & SUBSCRIPTION VIEW ==================== */}
        {currentTab === 'pricing' && (
          <div className="space-y-12 animate-fadeIn py-4">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" /> سرمایه‌گذاری مطمئن روی آینده شغلی
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">تعرفه‌ها و پلن‌های اشتراک باروین</h1>
              <p className="text-slate-400 text-base leading-relaxed">
                پلن مناسب سارا و تیم خود را انتخاب کنید و ظرف ۲ هفته محصول نرم‌افزاری خود را بدون نیاز به برنامه‌نویس پیاده‌سازی کنید.
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SUBSCRIPTION_PLANS.map(plan => (
                <div 
                  key={plan.id}
                  className={`bg-slate-900 rounded-3xl p-8 border flex flex-col justify-between shadow-2xl transition-all relative \${plan.popular ? 'border-[#0EA5E9] ring-2 ring-[#0EA5E9]/30 bg-gradient-to-b from-slate-900 to-sky-950/40' : 'border-slate-800'}\`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0EA5E9] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg">
                      انتخاب اول سارا (پیشنهاد ویژه)
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-black text-white">{plan.name}</h3>
                      <p className="text-slate-400 text-xs mt-2 leading-relaxed">{plan.description}</p>
                    </div>

                    <div className="flex items-baseline gap-1 py-4 border-y border-slate-800">
                      <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-xs text-slate-400">/ {plan.period}</span>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 mt-8 border-t border-slate-800">
                    <button 
                      onClick={() => {
                        setSelectedPlanId(plan.id);
                        setCheckoutModalOpen(true);
                      }}
                      className={`w-full py-4 rounded-2xl font-bold text-sm shadow-lg transition-all \${plan.popular ? 'bg-[#0EA5E9] hover:bg-sky-400 text-white shadow-sky-500/25' : 'bg-slate-800 hover:bg-slate-700 text-white'}\`}
                    >
                      {plan.id === 'free' ? 'شروع رایگان' : 'انتخاب و پرداخت اشتراک'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Test Payment Modal */}
            {checkoutModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-150 space-y-6 shadow-2xl animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">تایید نهایی پرداخت تستی</h3>
                    <button 
                      onClick={() => {
                        setCheckoutModalOpen(false);
                        setPaymentSuccess(false);
                      }}
                      className="text-slate-400 hover:text-white p-1"
                      aria-label="بستن پنجره"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {paymentSuccess ? (
                    <div className="text-center space-y-4 py-6">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto text-2xl font-bold">
                        ✓
                      </div>
                      <h4 className="text-lg font-bold text-white">پرداخت با موفقیت انجام شد!</h4>
                      <p className="text-xs text-slate-300">حساب سارا به پلن حرفه‌ای ارتقا یافت. تمامی دوره‌ها و امکانات پیشرفته باز شدند.</p>
                      <button 
                        onClick={() => {
                          setCheckoutModalOpen(false);
                          setPaymentSuccess(false);
                          navigateTo('dashboard');
                        }}
                        className="w-full py-3.5 rounded-2xl bg-[#0EA5E9] text-white font-bold text-sm"
                      >
                        ورود به داشبورد سارا
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">کاربر:</span>
                          <span className="font-bold text-white">سارا (مدیر بازاریابی)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">پلن انتخابی:</span>
                          <span className="font-bold text-sky-400">
                            {SUBSCRIPTION_PLANS.find(p => p.id === selectedPlanId)?.name}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs pt-2 border-t border-slate-800">
                          <span className="text-slate-400">مبلغ قابل پرداخت:</span>
                          <span className="font-black text-white">
                            {SUBSCRIPTION_PLANS.find(p => p.id === selectedPlanId)?.price}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-xs text-sky-300 flex items-center gap-2">
                        <Zap className="w-4 h-4 shrink-0" />
                        <span>این یک دروازه پرداخت تستی امن برای بررسی عملکرد پلتفرم است.</span>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button 
                          type="button"
                          onClick={() => setCheckoutModalOpen(false)}
                          className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                        >
                          انصراف
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            setPaymentSuccess(true);
                            showToast('اشتراک شما با موفقیت فعال شد!');
                          }}
                          className="flex-1 py-3 rounded-xl bg-[#0EA5E9] hover:bg-sky-400 text-white font-bold text-xs shadow-lg"
                        >
                          پرداخت و فعال‌سازی فوری
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

      </main>

      {/* Footer with Mandatory OrganizationServices */}
      <footer className="mt-24 border-t border-slate-800 bg-slate-900/60 backdrop-blur-md pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-white font-black text-lg">
                  ب
                </div>
                <span className="text-lg font-black text-white">آکادمی باروین (Barvin Academy)</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-md">
                پلتفرم پیشرو آموزش Vibe Coding و تبدیل سریع ایده‌ها به نرم‌افزار بدون کدنویسی. طراحی‌شده برای افراد آینده‌نگر مثل سارا تا با قدرت هوش مصنوعی در کمتر از ۲ هفته محصول خود را بسازند.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">دسترسی سریع</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => navigateTo('home')} className="hover:text-sky-400">صفحه اصلی</button></li>
                <li><button onClick={() => navigateTo('catalog')} className="hover:text-sky-400">کاتالوگ دوره‌ها</button></li>
                <li><button onClick={() => navigateTo('dashboard')} className="hover:text-sky-400">داشبورد سارا</button></li>
                <li><button onClick={() => navigateTo('sandbox')} className="hover:text-sky-400">شبیه‌ساز هوش مصنوعی</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">ارتباط با ما</h4>
              <p className="text-xs text-slate-400">تهران، خیابان ولیعصر، برج فناوری باروین</p>
              <p className="text-xs text-sky-400">support@barvin-academy.ir</p>
            </div>
          </div>

          {/* Mandatory OrganizationServices component */}
          <div className="pt-8 border-t border-slate-800">
            <div className="mb-4 text-xs font-bold text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>دایرکتوری رسمی و سازمان‌های همکار</span>
            </div>
            <OrganizationServices business="Barvin Academy Vibe Coding AI platform" />
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>تمامی حقوق محفوظ است © ۱۴۰۳ آکادمی باروین (Barvin Academy).</p>
            <p className="text-sky-400/80">ساخته شده با روش Vibe Coding و هوش مصنوعی</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
