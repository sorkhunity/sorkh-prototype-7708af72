export type CourseLevel = "beginner" | "intermediate" | "advanced";

export const COURSE_LEVEL_LABELS: Record<CourseLevel, string> = {
  beginner: "مقدماتی",
  intermediate: "متوسط",
  advanced: "پیشرفته"
};

export type Course = {
  id: string;
  title: string;
  subtitle: string;
  category: "vibe_coding" | "ai_tools" | "database" | "mvp";
  duration: string;
  lessonsCount: number;
  progress: number;
  coverImage: string;
  level: CourseLevel;
  description: string;
  instructor: string;
  rating: number;
  modules: {
    id: string;
    title: string;
    duration: string;
    lessons: { id: string; title: string; duration: string; completed: boolean; videoUrl?: string }[];
  }[];
};

export type PromptItem = {
  id: string;
  title: string;
  category: string;
  prompt: string;
  outputPreview: string;
  likes: number;
};

export type SubscriptionPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  popular?: boolean;
  features: string[];
  description: string;
};

export const COURSES: Course[] = [
  {
    id: "vibe-101",
    title: "مبانی Vibe Coding و خلق MVP با هوش مصنوعی",
    subtitle: "ساخت نرم‌افزار کامل تنها با پرامپت و زبان طبیعی بدون نوشتن یک خط کد",
    category: "vibe_coding",
    duration: "۴ ساعت و ۳۰ دقیقه",
    lessonsCount: 12,
    progress: 40,
    coverImage: "/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg",
    level: "beginner",
    description: "در این دوره ویژه مدیران و کارآفرینان مثل سارا، یاد می‌گیرید چطور ایده کسب‌وکار خود را در کمتر از ۲ هفته به یک محصول نرم‌افزاری کاملاً عملیاتی (MVP) تبدیل کنید.",
    instructor: "دکتر آریا باروین",
    rating: 4.9,
    modules: [
      {
        id: "m-1",
        title: "فصل اول: آشنایی با فلسفه Vibe Coding",
        duration: "۴۵ دقیقه",
        lessons: [
          { id: "l-1", title: "چرا کدنویسی سنتی مرده است؟", duration: "۱۲ دقیقه", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-2", title: "مفهوم پرامپت‌نویسی ساختاری برای هوش مصنوعی", duration: "۱۵ دقیقه", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-3", title: "آماده‌سازی محیط کاربری و دستیارهای هوشمند", duration: "۱۸ دقیقه", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" }
        ]
      },
      {
        id: "m-2",
        title: "فصل دوم: طراحی فرانت‌اند و ساختار صفحه",
        duration: "۱ ساعت و ۲۰ دقیقه",
        lessons: [
          { id: "l-4", title: "طراحی لندینگ پیج جذاب با هوش مصنوعی", duration: "۲۵ دقیقه", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-5", title: "مدیریت فرم‌ها و دکمه‌های تعاملی", duration: "۳۰ دقیقه", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-6", title: "واکنش‌گرایی و سازگاری با موبایل", duration: "۲۵ دقیقه", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" }
        ]
      },
      {
        id: "m-3",
        title: "فصل سوم: اتصال دیتابیس و انتشار نهایی",
        duration: "۲ ساعت و ۲۵ دقیقه",
        lessons: [
          { id: "l-7", title: "طراحی دیتابیس با پرامپت‌های زبانی", duration: "۴۰ دقیقه", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-8", title: "مدیریت کاربران و احراز هویت", duration: "۴۵ دقیقه", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: "l-9", title: "استقرار روی هاست ابری و تست نهایی MVP", duration: "۶۰ دقیقه", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" }
        ]
      }
    ]
  },
  {
    id: "ai-prompt-pro",
    title: "استاد پرامپت‌نویسی پیشرفته برای مدیران بازاریابی",
    subtitle: "تولید محتوا، کمپین‌های خودکار و تحلیل داده با ابزارهای هوش مصنوعی",
    category: "ai_tools",
    duration: "۳ ساعت",
    lessonsCount: 10,
    progress: 0,
    coverImage: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    level: "intermediate",
    description: "مختص مدیرانی که می‌خواهند بازاریابی محصول را با اتوماسیون هوشمند و پرامپت‌های دقیق منفجر کنند.",
    instructor: "سارا رضایی",
    rating: 4.8,
    modules: [
      {
        id: "mp-1",
        title: "فصل اول: ساخت قیف فروش خودکار",
        duration: "۹۰ دقیقه",
        lessons: [
          { id: "lp-1", title: "اصول نگارش پرامپت‌های بازاریابی", duration: "۳۰ دقیقه", completed: false },
          { id: "lp-2", title: "طراحی کپشن و بنر تبلیغاتی با هوش مصنوعی", duration: "۳۰ دقیقه", completed: false }
        ]
      }
    ]
  },
  {
    id: "db-no-code",
    title: "معماری دیتابیس‌های ابری برای اپلیکیشن‌های نوپا",
    subtitle: "ساختاردهی جدول‌ها، ارتباطات و امنیت داده بدون دانش SQL",
    category: "database",
    duration: "۲ ساعت و ۱۵ دقیقه",
    lessonsCount: 8,
    progress: 0,
    coverImage: "/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg",
    level: "advanced",
    description: "چطور بدون یادگیری کوئری‌های پیچیده، ساختار داده‌های اپلیکیشن خود را امن و مقیاس‌پذیر بسازید.",
    instructor: "مهندس کامران وفایی",
    rating: 4.9,
    modules: [
      {
        id: "mdb-1",
        title: "فصل اول: طراحی موجودیت‌ها",
        duration: "۷۵ دقیقه",
        lessons: [
          { id: "ldb-1", title: "شناخت رابطه یک به چند در دیتابیس", duration: "۳۵ دقیقه", completed: false }
        ]
      }
    ]
  }
];

export const PROMPT_SAMPLES: PromptItem[] = [
  {
    id: "p-1",
    title: "طراحی دیتابیس کاربران و سفارشات",
    category: "دیتابیس",
    prompt: "یک ساختار جدول استاندارد برای ثبت نام کاربران، کیف پول، و ثبت سفارشات آنلاین با پشتیبانی از وضعیت پرداخت ایجاد کن.",
    outputPreview: "CREATE TABLE users (id UUID PRIMARY KEY, name TEXT, email TEXT);\nCREATE TABLE orders (id UUID PRIMARY KEY, user_id UUID, amount INT, status TEXT);",
    likes: 142
  },
  {
    id: "p-2",
    title: "تولید لندینگ پیج SaaS مدرن",
    category: "فرانت‌اند",
    prompt: "یک لندینگ پیج واکنش‌گرا با رنگ‌بندی تیره مدرن، هدر ثابت، بخش قهرمان (Hero) با دکمه اقدام و کارت‌های ویژگی برای یک استارتاپ هوش مصنوعی بنویس.",
    outputPreview: "<div class='min-h-dvh bg-slate-900 text-slate-100'>\n  <header class='flex justify-between p-4 border-b border-slate-800'>...</header>\n  <main class='container mx-auto px-4 py-16 text-center'>...</main>\n</div>",
    likes: 218
  },
  {
    id: "p-3",
    title: "سیستم مدیریت تیکت پشتیبانی",
    category: "منطق اپلیکیشن",
    prompt: "یک فرم ثبت تیکت با فیلدهای موضوع، دسته‌بندی، اولویت (کم، متوسط، فوری) و قابلیت آپلود ضمیمه همراه با لیست تیکت‌های باز طراحی کن.",
    outputPreview: "State management: tickets list, status filter ('open' | 'closed'), create ticket modal with validation.",
    likes: 95
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "فری‌میوم (آغاز مسیر)",
    price: "۰ تومان",
    period: "رایگان همیشه",
    description: "مناسب برای آشنایی با فلسفه Vibe Coding و دسترسی به ویدیوهای معرفی.",
    features: [
      "دسترسی به ۳ درس اول دوره مبانی",
      "امکان استفاده آزمایشی از AI Sandbox",
      "عضویت در انجمن هم‌بنیان‌گذاران",
      "پشتیبانی جامعه کاربران"
    ]
  },
  {
    id: "pro",
    name: "اشتراک حرفه‌ای ماهانه",
    price: "۴۹۰,۰۰۰ تومان",
    period: "ماهانه",
    popular: true,
    description: "مختص سارا و تمام کسانی که می‌خواهند ظرف ۲ هفته MVP خود را کامل بسازند.",
    features: [
      "دسترسی نامحدود به تمامی دوره‌های پلتفرم",
      "دسترسی کامل به AI Sandbox و تولید کد پیشرفته",
      "پشتیبانی اختصاصی و رفع اشکال پرامپت با هوش مصنوعی",
      "گواهی معتبر پایان دوره باروین",
      "بروزرسانی‌های رایگان هفتگی"
    ]
  },
  {
    id: "vip",
    name: "بسته تخصصی استارتاپ",
    price: "۱,۲۰۰,۰۰۰ تومان",
    period: "دوره جامع مادام‌العمر",
    description: "برای تیم‌ها و مدیرانی که به دنبال مشاوره اختصاصی و ساخت کامل محصول هستند.",
    features: [
      "دسترسی مادام‌العمر به تمام دوره‌ها و کارگاه‌ها",
      "۳ جلسه مشاوره اختصاصی ۱ به ۱ با منتور ارشد",
      "دریافت قالب‌های آماده پولی و دیتابیس‌های آماده",
      "معرفی به شتاب‌دهنده‌های همکار باروین",
      "پشتیبانی اختصاصی VIP ۲۴ ساعته"
    ]
  }
];
