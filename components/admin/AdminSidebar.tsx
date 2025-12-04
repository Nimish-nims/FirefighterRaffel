"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  MapPin,
  Ticket,
  Trophy,
  Flame,
  Home,
  ChevronRight,
  Settings,
  User,
} from "lucide-react";

const navItems = [
  { 
    href: "/admin/dashboard", 
    label: "Dashboard", 
    icon: LayoutDashboard,
    description: "Overview & stats"
  },
  { 
    href: "/admin/locations", 
    label: "Locations", 
    icon: MapPin,
    description: "Manage campaigns"
  },
  { 
    href: "/admin/tickets", 
    label: "Tickets", 
    icon: Ticket,
    description: "View purchases"
  },
  { 
    href: "/admin/winners", 
    label: "Winners", 
    icon: Trophy,
    description: "Draw & manage"
  },
  { 
    href: "/admin/profile", 
    label: "Profile", 
    icon: User,
    description: "Account & settings"
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-72 flex-col border-r bg-card">
      {/* Logo Section */}
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-orange-500">
          <Flame className="h-5 w-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-lg">Admin Panel</span>
          <p className="text-xs text-muted-foreground">Fire Station Fundraiser</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-4">
          Management
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 group",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg",
                  isActive ? "bg-white/20" : "bg-muted group-hover:bg-background"
                )}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.label}</p>
                  <p className={cn(
                    "text-xs",
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {item.description}
                  </p>
                </div>
                {isActive && (
                  <ChevronRight className="h-4 w-4" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-3">
          Quick Actions
        </p>
        <Link href="/admin/locations/new">
          <Button variant="outline" className="w-full justify-start gap-2">
            <MapPin className="h-4 w-4" />
            Add Location
          </Button>
        </Link>
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
            <Home className="h-4 w-4" />
            View Public Site
          </Button>
        </Link>
      </div>
    </div>
  );
}
