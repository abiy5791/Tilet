"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Sellers", href: "/sellers" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [cartCount] = useState(2);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#0b3d2e] text-white text-center py-2 px-4 text-xs font-medium tracking-wide">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-gold" />
          Free shipping on orders over $200 — Handcrafted with love from Shiro Meda
          <Sparkles className="h-3 w-3 text-gold" />
        </span>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg shadow-[#0b3d2e]/5 py-2"
            : "bg-background/95 backdrop-blur-sm border-b border-[#0b3d2e]/5 py-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div className="bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] p-2.5 rounded-xl text-white shadow-md shadow-[#0b3d2e]/20 group-hover:shadow-lg group-hover:shadow-[#0b3d2e]/30 transition-all duration-300 group-hover:scale-105">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-[#0b3d2e] to-gold rounded-xl opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tight text-[#0b3d2e] leading-none">
                  Tilet
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-semibold leading-tight">
                  Ethiopian Heritage
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActiveLink(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 group ${
                      active
                        ? "text-[#0b3d2e]"
                        : "text-[#0b3d2e]/70 hover:text-[#0b3d2e]"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#0b3d2e] to-gold rounded-full transition-all duration-300 ${
                        active ? "w-8" : "w-0 group-hover:w-6"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar */}
            <div className={`hidden lg:block transition-all duration-300 ${searchOpen ? "flex-1 max-w-xl mx-6" : "flex-1 max-w-sm mx-6"}`}>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0b3d2e]/40 group-focus-within:text-gold transition-colors" />
                <Input
                  type="text"
                  placeholder="Search habesha kemis, tilfi, gabi..."
                  className="w-full bg-[#0b3d2e]/[0.03] border border-[#0b3d2e]/8 rounded-full py-2.5 pl-11 pr-4 focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/40 text-sm placeholder:text-[#0b3d2e]/30 transition-all duration-300 hover:bg-[#0b3d2e]/[0.06]"
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setSearchOpen(false)}
                />
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-1">
              <Link href="/auth">
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-[#0b3d2e]/5 transition-colors">
                  <User className="h-[18px] w-[18px] text-[#0b3d2e]/70" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 relative hover:bg-[#0b3d2e]/5 transition-colors">
                <Heart className="h-[18px] w-[18px] text-[#0b3d2e]/70" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold rounded-full ring-2 ring-background" />
              </Button>
              <Link href="/checkout">
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 relative hover:bg-[#0b3d2e]/5 transition-colors group">
                  <ShoppingBag className="h-[18px] w-[18px] text-[#0b3d2e]/70 group-hover:text-[#0b3d2e] transition-colors" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white text-[10px] w-[18px] h-[18px] rounded-full font-bold shadow-md">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden rounded-full h-10 w-10">
                    <Menu className="h-5 w-5 text-[#0b3d2e]" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[320px] sm:w-[380px] p-0 border-l-0">
                  <div className="flex flex-col h-full">
                    {/* Mobile Header */}
                    <div className="p-6 bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] text-white">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-serif font-bold">Tilet</span>
                        </div>
                      </div>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                        <Input
                          type="text"
                          placeholder="Search..."
                          className="pl-10 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40"
                        />
                      </div>
                    </div>

                    {/* Mobile Nav */}
                    <nav className="flex-1 px-4 py-6">
                      {navLinks.map((link, i) => {
                        const active = isActiveLink(link.href);
                        return (
                          <Link
                            key={link.label}
                            href={link.href}
                            className={`flex items-center justify-between px-4 py-4 rounded-xl font-medium transition-all animate-slide-in ${
                              active
                                ? "bg-[#0b3d2e]/10 text-[#0b3d2e]"
                                : "text-[#0b3d2e] hover:bg-[#0b3d2e]/5"
                            }`}
                            style={{ animationDelay: `${i * 0.05}s` }}
                            onClick={() => setIsOpen(false)}
                          >
                            {link.label}
                            <ChevronRight className={`h-4 w-4 ${active ? "text-[#0b3d2e]" : "text-[#0b3d2e]/30"}`} />
                          </Link>
                        );
                      })}
                    </nav>

                    {/* Mobile CTA */}
                    <div className="p-6 border-t border-[#0b3d2e]/5 space-y-3">
                      <Link href="/auth" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] hover:opacity-90 text-white rounded-xl py-5 font-semibold shadow-lg shadow-[#0b3d2e]/20">
                          Sign In
                        </Button>
                      </Link>
                      <Link href="/seller/dashboard" onClick={() => setIsOpen(false)}>
                        <Button variant="outline" className="w-full border-[#0b3d2e]/20 text-[#0b3d2e] rounded-xl py-5 font-semibold mt-2">
                          Seller Dashboard
                        </Button>
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
