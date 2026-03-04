"use client";

import { useState } from "react";
import {
  Home,
  FileText,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen border-r bg-background transition-all duration-300 flex flex-col",
        collapsed ? "w-20 items-center" : "w-64"
      )}
    >
      {/* Toggle */}
      <div
        className={cn(
          "flex items-center p-4",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <span className="text-lg font-semibold">
            Async Knowledge
          </span>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </Button>
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-2 px-2">
        <SidebarItem
          href="/dashboard"
          icon={<Home size={20} />}
          label="Dashboard"
          collapsed={collapsed}
        />
        <SidebarItem
          href="#"
          icon={<FileText size={20} />}
          label="Knowledge"
          collapsed={collapsed}
        />
        <SidebarItem
          href="#"
          icon={<Settings size={20} />}
          label="Settings"
          collapsed={collapsed}
        />
      </nav>
    </aside>
  );
}

function SidebarItem({
  href,
  icon,
  label,
  collapsed,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all",
        collapsed
          ? "justify-center p-3"
          : "gap-3 px-3 py-2"
      )}
      title={collapsed ? label : ""}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}
