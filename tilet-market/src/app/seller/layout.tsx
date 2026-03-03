"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Store,
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Mail,
  Settings,
  Search,
  Bell,
  Plus,
  Sparkles,
} from "lucide-react";

const sidebarLinks = [
  { label: "Dashboard", href: "/seller/dashboard", tab: "overview", icon: LayoutDashboard },
  { label: "Products", href: "/seller/dashboard?tab=products", tab: "products", icon: Package },
  { label: "Orders", href: "/seller/dashboard?tab=orders", tab: "orders", icon: ShoppingCart },
  { label: "Analytics", href: "/seller/dashboard?tab=analytics", tab: "analytics", icon: BarChart3 },
  { label: "Messages", href: "/seller/dashboard?tab=messages", tab: "messages", icon: Mail },
];

function SidebarNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") ?? "overview";

  return (
    <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
      {sidebarLinks.map((link) => {
        const isActive = pathname === "/seller/dashboard" && activeTab === link.tab;
        return (
          <Link
            key={link.label}
            href={link.href}
            className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              isActive
                ? "bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white shadow-lg shadow-[#0b3d2e]/20"
                : "text-[#0b3d2e] hover:bg-[#0b3d2e]/5"
            }`}
          >
            <link.icon className={`h-5 w-5 ${isActive ? "" : "text-[#0b3d2e]/60 group-hover:text-[#0b3d2e]"}`} />
            <span className="font-medium text-sm">{link.label}</span>
          </Link>
        );
      })}

      <div className="pt-4 mt-4 border-t border-[#0b3d2e]/5">
        <Link
          href="/seller/dashboard?tab=settings"
          className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
            pathname === "/seller/dashboard" && activeTab === "settings"
              ? "bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white shadow-lg shadow-[#0b3d2e]/20"
              : "text-[#0b3d2e] hover:bg-[#0b3d2e]/5"
          }`}
        >
          <Settings className={`h-5 w-5 ${pathname === "/seller/dashboard" && activeTab === "settings" ? "" : "text-[#0b3d2e]/60 group-hover:text-[#0b3d2e]"}`} />
          <span className="font-medium text-sm">Settings</span>
        </Link>
      </div>
    </nav>
  );
}

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#fdfcf9]">
      {/* Sidebar */}
      <aside className="w-72 border-r border-[#0b3d2e]/10 bg-card hidden md:flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-[#0b3d2e]/5">
          <div className="bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-md shadow-[#0b3d2e]/25">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-[#0b3d2e] font-bold leading-tight text-lg">Tilet</h1>
            <p className="text-[10px] text-gold font-semibold uppercase tracking-[0.18em]">
              Seller Portal
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl text-[#0b3d2e] hover:bg-[#0b3d2e]/5 transition-all duration-300"
                >
                  <link.icon className="h-5 w-5 text-[#0b3d2e]/60" />
                  <span className="font-medium text-sm">{link.label}</span>
                </Link>
              ))}
            </nav>
          }
        >
          <SidebarNav />
        </Suspense>

        <div className="p-4 bg-gradient-to-br from-[#0b3d2e]/5 to-gold/10 m-4 rounded-2xl border border-[#0b3d2e]/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center font-bold text-gold">
              AK
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold truncate">Abebe Kebede</p>
              <p className="text-[10px] text-muted-foreground truncate">
                Premium Merchant
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-gold ml-auto" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-[#0b3d2e]/10 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-8 shrink-0">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders, products, customers..."
                className="pl-10 bg-[#0b3d2e]/5 border border-[#0b3d2e]/10 rounded-xl h-11"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-11 h-11 rounded-xl bg-[#0b3d2e]/5 border border-[#0b3d2e]/10 flex items-center justify-center text-muted-foreground hover:text-[#0b3d2e] transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl text-sm gap-2 font-semibold px-5 h-11 shadow-md shadow-[#0b3d2e]/20">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
