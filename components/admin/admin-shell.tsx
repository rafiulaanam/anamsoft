"use client";

import * as React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  LayoutDashboard,
  Layers,
  Image,
  Mail,
  Settings,
  FileSpreadsheet,
  Search,
  KanbanSquare,
  Menu,
  ChevronLeft,
  ChevronRight,
  Globe,
  LogOut,
  Briefcase,
  FileText,
  Box,
  LayoutTemplate,
} from "lucide-react";
import type { Route } from "next";

interface AdminShellProps {
  children: React.ReactNode;
  currentPath: string;
  leadsCount?: number;
  unreadLeadsCount?: number;
}

const adminNavItems: { label: string; href: Route; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Overview", href: "/admin" as Route, icon: LayoutDashboard },
  { label: "Services", href: "/admin/services" as Route, icon: Layers },
  { label: "Templates", href: "/admin/templates" as Route, icon: LayoutTemplate },
  { label: "Portfolio", href: "/admin/portfolio" as Route, icon: Image },
  { label: "Leads", href: "/admin/leads" as Route, icon: Mail },
  { label: "Projects", href: "/admin/projects" as Route, icon: FileSpreadsheet },
  { label: "Estimates", href: "/admin/estimates" as Route, icon: FileSpreadsheet },
  { label: "Website audits", href: "/admin/audits" as Route, icon: Search },
  { label: "Kanban", href: "/admin/kanban" as Route, icon: KanbanSquare },
  { label: "Business", href: "/admin/business" as Route, icon: Briefcase },
  { label: "Documents", href: "/admin/business/documents" as Route, icon: FileText },
  { label: "Amazon products", href: "/admin/business/products" as Route, icon: Box },
  { label: "Settings", href: "/admin/settings" as Route, icon: Settings },
];

export function AdminShell({ children, currentPath, leadsCount, unreadLeadsCount }: AdminShellProps) {
  const { data: session } = useSession();
  const [liveLeadsCount, setLiveLeadsCount] = React.useState(leadsCount);
  const [liveUnreadCount, setLiveUnreadCount] = React.useState(unreadLeadsCount);
  const [isCollapsed, setIsCollapsed] = useLocalStorage<boolean>("admin-sidebar-collapsed", false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const toggleCollapsed = () => setIsCollapsed((prev) => !prev);

  React.useEffect(() => {
    setLiveLeadsCount(leadsCount);
    setLiveUnreadCount(unreadLeadsCount);
  }, [leadsCount, unreadLeadsCount]);

  React.useEffect(() => {
    let active = true;
    const fetchCounts = async () => {
      try {
        const res = await fetch("/api/leads/summary", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        if (typeof data.total === "number") setLiveLeadsCount(data.total);
        if (typeof data.unread === "number") setLiveUnreadCount(data.unread);
      } catch (err) {
        console.error("Lead summary fetch failed", err);
      }
    };
    fetchCounts();
    const id = setInterval(fetchCounts, 30000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const SidebarContent = ({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) => (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center gap-2 px-4 py-4", collapsed ? "justify-center" : "justify-start")}>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
          AS
        </div>
        {!collapsed && (
          <div className="text-left">
            <p className="text-xs uppercase text-muted-foreground">AnamSoft</p>
            <p className="text-sm font-semibold">Admin</p>
          </div>
        )}
      </div>
      <ScrollArea className="flex-1">
        <nav className="space-y-1 px-2">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const active = currentPath === item.href || currentPath.startsWith(`${item.href}/`);
            const showUnread = false;
            const showTotal = item.label === "Leads" && typeof liveLeadsCount === "number" && liveLeadsCount > 0;
            const labelSuffix = showTotal ? ` (${liveLeadsCount})` : "";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-accent-foreground",
                  collapsed && "justify-center px-2"
                )}
                onClick={onNavigate}
                aria-label={collapsed ? `${item.label}${labelSuffix}` : undefined}
              >
                <Icon className="h-4 w-4" />
                {!collapsed && (
                  <span className="flex items-center gap-2">
                    {item.label}
                    {labelSuffix && <span className="text-xs text-muted-foreground">{labelSuffix}</span>}
                    {showUnread && (
                      <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {unreadLeadsCount}
                      </span>
                    )}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
      <div className={cn("flex items-center justify-between px-3 py-3", collapsed && "justify-center")}>
        {!collapsed && (
          <div className="text-xs text-muted-foreground">
            <p>{session?.user?.email ?? "Admin"}</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="h-8 w-8 sm:h-8 sm:w-8"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-muted">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "sticky left-0 top-0 hidden h-screen border-r bg-background/95 backdrop-blur transition-[width] duration-300 lg:block",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      {/* Mobile navigation trigger + drawer */}
      <Button
        variant="outline"
        size="sm"
        className="fixed left-3 top-3 z-30 h-10 w-10 lg:hidden"
        aria-label="Open navigation"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent className="p-0 sm:max-w-[85vw]">
          <SheetHeader className="px-4 pt-4 pb-2">
            <SheetTitle>Admin navigation</SheetTitle>
          </SheetHeader>
          <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
          <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4 lg:px-6">
            <div className="flex items-center gap-3">
              <div className="pl-14 lg:pl-0">
                <p className="text-xs uppercase text-muted-foreground">AnamSoft</p>
                <p className="text-lg font-semibold text-foreground">Admin</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>View site</span>
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={() => signOut({ callbackUrl: "/login" })}>
                <LogOut className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">Sign out</span>
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1 px-3 pb-8 pt-4 sm:px-4 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
