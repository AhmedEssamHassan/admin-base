import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { isRTL } from "@/lib/i18n";
import { useTranslation } from "react-i18next";

type Item = { to: string; label: string; icon?: React.ReactNode };
type Group = { key: string; label: string; items: Item[] };

export default function AppSidebar({ groups }: { groups: Group[] }) {
  const loc = useLocation();
  const { i18n } = useTranslation();

  const isRtl = isRTL(i18n.language);

  // open the group containing the active route by default; keep user toggles
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const g of groups) {
      next[g.key] = g.items.some(
        (it) =>
          loc.pathname === it.to ||
          (it.to !== "/" && loc.pathname.startsWith(it.to))
      );
    }
    setOpen((prev) => ({ ...next, ...prev }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname, groups.map((g) => g.key).join("|")]);

  const computed = useMemo(() => {
    return groups.map((g) => ({
      ...g,
      items: g.items.map((it) => ({
        ...it,
        active:
          loc.pathname === it.to ||
          (it.to !== "/" && loc.pathname.startsWith(it.to)),
      })),
    }));
  }, [groups, loc.pathname]);

  return (
    <Sidebar side={isRtl ? "right" : "left"} collapsible="icon">
      <SidebarHeader>
        <div className="text-lg font-bold">My Admin</div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {computed.map((g) => (
            <Collapsible
              key={g.key}
              open={open[g.key]}
              onOpenChange={(v) => setOpen((s) => ({ ...s, [g.key]: v }))}
              asChild
            >
              <SidebarMenuItem>
                {/* Group header as the trigger */}
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton className="justify-between">
                    <span className="truncate">{g.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        open[g.key] && "rotate-180"
                      )}
                    />
                  </SidebarMenuButton>
                </CollapsibleTrigger>

                {/* Sub-items */}
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {g.items.map((it) => (
                      <SidebarMenuSubItem key={it.to}>
                        <SidebarMenuSubButton asChild isActive={it.active}>
                          <Link to={it.to}>
                            {it.icon}
                            <span className="truncate">{it.label}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="text-xs text-center p-2">© 2024 My Company</div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
