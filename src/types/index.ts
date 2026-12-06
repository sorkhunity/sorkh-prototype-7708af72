export type ScreenId = "home" | "catalog" | "dashboard" | "player" | "sandbox" | "pricing";

export type Toast = {
  id: string;
  message: string;
  type: "success" | "info" | "error";
};

export interface UserState {
  name: string;
  role: string;
  avatar: string;
  streakDays: number;
  completedLessons: number;
  totalLessons: number;
  activeCourseId: string;
  activeLessonId: string;
  activePlan: string;
}

export const INITIAL_USER: UserState = {
  name: "سارا رضایی",
  role: "مدیر بازاریابی و بنیان‌گذار MVP",
  avatar: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
  streakDays: 14,
  completedLessons: 5,
  totalLessons: 12,
  activeCourseId: "vibe-101",
  activeLessonId: "l-4",
  activePlan: "pro"
};
