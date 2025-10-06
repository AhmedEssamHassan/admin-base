import i18n from "i18next";
import { initReactI18next } from "react-i18next";
const saved = localStorage.getItem("lang") as "en" | "ar" | null;
const lng = saved ?? "en";
export const resources = {
  en: {
    common: {
      appName: "Admin Console",
      dashboard: "Dashboard",
      users: "Users",
      add: "Add",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      actions: "Actions",
      name: "Name",
      email: "Email",
      role: "Role",
      language: "Language",
      en: "English",
      ar: "Arabic",
      // en.common
      content: "Content",
      management: "Management",
      settings: "Settings",
      articles: "Articles",
      media: "Media",
      roles: "Roles",
      siteSettings: "Site settings",
    },
  },
  ar: {
    common: {
      appName: "لوحة الإدارة",
      dashboard: "اللوحة الرئيسية",
      users: "المستخدمون",
      add: "إضافة",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      actions: "إجراءات",
      name: "الاسم",
      email: "البريد الإلكتروني",
      role: "الدور",
      language: "اللغة",
      en: "الإنجليزية",
      ar: "العربية",
    },
  },
} as const;
i18n.use(initReactI18next).init({
  resources,
  lng,
  fallbackLng: "en",
  defaultNS: "common",
  interpolation: { escapeValue: false },
});
export default i18n;
export const isRTL = (l: string) => l === "ar";

// src/lib/api.ts — Axios client + helpers
import axios from "axios";
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });
export type PageQuery = {
  page?: number;
  pageSize?: number;
  search?: string;
  sort?: string;
};
export type PageResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

// Users types
export type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
};

// Users API — adjust paths to your backend
export const UsersApi = {
  list(q: PageQuery = {}) {
    return api
      .get<PageResult<User>>("/users", { params: q })
      .then((r) => r.data);
  },
  get(id: string) {
    return api.get<User>(`/users/${id}`).then((r) => r.data);
  },
  create(data: Omit<User, "id">) {
    return api.post<User>("/users", data).then((r) => r.data);
  },
  update(id: string, data: Partial<Omit<User, "id">>) {
    return api.put<User>(`/users/${id}`, data).then((r) => r.data);
  },
  delete(id: string) {
    return api.delete<void>(`/users/${id}`).then((r) => r.data);
  },
};
