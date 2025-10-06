// App.tsx
import "./App.css";
import { useEffect, useMemo } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isRTL } from "@/lib/i18n";
import { navGroups } from "@/config/nav";
import {
  LayoutDashboard,
  Users as UsersIcon,
  FileText,
  Image,
  Shield,
  Settings,
} from "lucide-react";
import UsersPage from "@/pages/users/UsersPage";
import ThemeToggle from "./components/layout/ThemeToggle";
import LangToggle from "./components/layout/LangToggle";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import AppSidebar from "./components/layout/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";

function Icon({ name }: { name: string }) {
  switch (name) {
    case "dashboard":
      return <LayoutDashboard className="w-4 h-4" />;
    case "users":
      return <UsersIcon className="w-4 h-4" />;
    case "file-text":
      return <FileText className="w-4 h-4" />;
    case "image":
      return <Image className="w-4 h-4" />;
    case "shield":
      return <Shield className="w-4 h-4" />;
    case "settings":
      return <Settings className="w-4 h-4" />;
    default:
      return null;
  }
}

function Shell() {
  const { i18n, t } = useTranslation();
  const isRtl = isRTL(i18n.language);

  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    localStorage.setItem("lang", i18n.language);
  }, [i18n.language, isRtl]);

  // build grouped items with translated labels and icons
  const groups = useMemo(() => {
    return navGroups.map((g) => ({
      key: g.key,
      label: t(g.key),
      items: g.items.map((n) => ({
        to: n.to,
        label: t(n.key),
        icon: <Icon name={n.icon} />,
      })),
    }));
  }, [i18n.language]);

  return (
    <SidebarProvider>
      <AppSidebar groups={groups} />

      <SidebarInset>
        <header className="sticky top-0 z-10 bg-white border-b dark:bg-zinc-900">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
            <SidebarTrigger />
            <div className="font-bold text-brand">{t("appName")}</div>
            <div className="ms-auto flex items-center gap-2">
              <ThemeToggle />
              <LangToggle />
            </div>
          </div>
        </header>

        <main className="px-4 py-6">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="/users" element={<UsersPage />} />
            {/* add /articles, /media, /roles, /site routes when ready */}
          </Routes>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
