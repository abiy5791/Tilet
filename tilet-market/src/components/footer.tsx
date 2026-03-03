import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Ethiopian pattern overlay */}
      <div className="absolute inset-0 ethiopian-cross pointer-events-none" />

      {/* Main Footer */}
      <div className="relative bg-[#0b3d2e] text-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top section - CTA */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-16 border-b border-white/10">
            <div className="text-center lg:text-left max-w-lg">
              <h3 className="text-3xl font-serif font-bold mb-3">
                Stay in the Loop
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Get early access to new arrivals, weaver stories, and exclusive heritage drops.
              </p>
            </div>
            <form className="flex gap-3 w-full max-w-md">
              <Input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-xl bg-white/8 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-gold/30 focus-visible:border-gold/30 h-12"
              />
              <Button className="bg-gold hover:bg-gold-dark text-[#0b3d2e] font-bold px-8 rounded-xl h-12 shadow-lg shadow-gold/20 hover:shadow-gold/30 transition-all">
                Subscribe
              </Button>
            </form>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
            {/* Brand */}
            <div className="space-y-6 lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="bg-gradient-to-br from-gold to-gold-dark p-2.5 rounded-xl shadow-lg">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0b3d2e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-serif font-bold text-white leading-none block">
                    Tilet
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-semibold">
                    Ethiopian Heritage
                  </span>
                </div>
              </Link>
              <p className="text-sm text-white/50 leading-relaxed">
                Bridging ancient Ethiopian craftsmanship with the modern global fashion stage. Supporting local artisans since 2024.
              </p>
              {/* Social Icons */}
              <div className="flex gap-3">
                {["M22 5.8a8.5 8.5 0 0 1-2.36.64 4.13 4.13 0 0 0 1.81-2.27 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.64 11.64 0 0 1 3.39 4.62a4.16 4.16 0 0 0 1.27 5.49A4.09 4.09 0 0 1 2.8 9.5v.05a4.1 4.1 0 0 0 3.3 4.03 4.1 4.1 0 0 1-1.86.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.34a11.62 11.62 0 0 0 6.29 1.84",
                  "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                  "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01"
                ].map((d, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-white/8 hover:bg-gold/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60">
                      <path d={d} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Marketplace */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-6">Marketplace</h5>
              <ul className="space-y-3">
                {[
                  { label: "All Collections", href: "/shop" },
                  { label: "Featured Artisans", href: "/shop" },
                  { label: "Bridal Wear", href: "/shop?category=wedding" },
                  { label: "New Arrivals", href: "/shop" },
                  { label: "Sell on Tilet", href: "/auth" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-200 flex items-center gap-1 group">
                      {item.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-6">Support</h5>
              <ul className="space-y-3">
                {["Shipping Policy", "Returns & Exchanges", "Order Tracking", "FAQ", "Size Guide"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-white/50 hover:text-gold transition-colors duration-200 flex items-center gap-1 group">
                      {item}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-6">Contact</h5>
              <ul className="space-y-4">
                <li className="flex gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                  </div>
                  <span className="text-sm text-white/50 leading-relaxed">Shiro Meda Market, Addis Ababa, Ethiopia</span>
                </li>
                <li className="flex gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <Mail className="h-3.5 w-3.5 text-gold" />
                  </div>
                  <span className="text-sm text-white/50">hello@tilet.com</span>
                </li>
                <li className="flex gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <Phone className="h-3.5 w-3.5 text-gold" />
                  </div>
                  <span className="text-sm text-white/50">+251 91 234 5678</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/30">
              &copy; 2026 Tilet Market. Handcrafted with pride in Ethiopia.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy</Link>
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms</Link>
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
