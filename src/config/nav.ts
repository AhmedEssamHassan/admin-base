export type NavItem = { to: string; key: string; icon: string };
export type NavGroup = { key: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    key: "content",
    items: [
      { to: "/", key: "dashboard", icon: "dashboard" },
      { to: "/articles", key: "articles", icon: "file-text" },
      { to: "/media", key: "media", icon: "image" },
    ],
  },
  {
    key: "management",
    items: [
      { to: "/users", key: "users", icon: "users" },
      { to: "/roles", key: "roles", icon: "shield" },
    ],
  },
  {
    key: "settings",
    items: [{ to: "/site", key: "siteSettings", icon: "settings" }],
  },
];

// ➜ flat list for places that still expect navItems
export const navItems = navGroups.flatMap((g) => g.items);
