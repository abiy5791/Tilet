import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  CreditCard,
  Globe,
  Award,
  ArrowRight,
  Star,
  Users,
  Package,
  Quote,
} from "lucide-react";
import { products, categories } from "@/lib/mock-data";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.isFeatured);

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative min-h-[92vh] w-full overflow-hidden">
        {/* Background with parallax-like depth */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=1920&h=1080&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b3d2e]/95 via-[#0b3d2e]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e]/60 via-transparent to-[#0b3d2e]/20" />
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 cultural-pattern" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />

        {/* Content */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center min-h-[92vh]">
          <div className="max-w-2xl space-y-8 py-24">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-2 px-5">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-white/90 text-xs font-semibold uppercase tracking-[0.15em]">
                Heritage Collection 2026
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight">
              Where Ancient
              <span className="block text-gradient-gold mt-1">Craft Meets</span>
              Modern Style
            </h1>

            <p className="text-lg text-white/70 max-w-lg font-light leading-relaxed">
              Shop directly from Shiro Meda&apos;s finest artisans. Exquisite
              hand-woven garments carrying three thousand years of tradition.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/shop">
                <Button className="px-8 py-6 bg-gold hover:bg-gold-dark text-[#0b3d2e] rounded-xl font-bold text-base shadow-xl shadow-gold/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-gold/30 group">
                  Explore Collection
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/auth">
                <Button
                  variant="outline"
                  className="px-8 py-6 border border-white/25 text-white hover:bg-white hover:text-[#0b3d2e] rounded-xl font-bold text-base backdrop-blur-sm transition-all duration-300"
                >
                  Become a Seller
                </Button>
              </Link>
            </div>
          </div>

          {/* Floating Stats Bar */}
          <div className="absolute bottom-16 left-4 right-4 sm:left-auto sm:right-8 sm:bottom-20 z-30 max-w-lg">
            <div className="glass-dark rounded-2xl p-5 flex items-center divide-x divide-white/10">
              {[
                { icon: Users, value: "2,800+", label: "Artisans" },
                { icon: Package, value: "15K+", label: "Products" },
                { icon: Star, value: "4.9", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label} className="flex-1 flex items-center justify-center gap-3 px-4">
                  <stat.icon className="h-5 w-5 text-gold shrink-0" />
                  <div>
                    <p className="text-white font-bold text-sm leading-none">{stat.value}</p>
                    <p className="text-white/40 text-[10px] uppercase tracking-wider mt-0.5">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FEATURED CATEGORIES ═══════ */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Explore
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#0b3d2e]">
            Curated Collections
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Each piece reflects centuries of Ethiopian textile tradition,
            crafted with precision and cultural significance.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category, i) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer hover-lift"
            >
              <div className="absolute inset-0 bg-slate-200">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e] via-[#0b3d2e]/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold block mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {category.productCount} pieces
                </span>
                <h3 className="text-lg font-serif font-bold text-white leading-tight">
                  {category.name}
                </h3>
                <div className="h-0.5 w-0 group-hover:w-8 bg-gold mt-2 transition-all duration-500 rounded-full" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════ NEW ARRIVALS ═══════ */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b3d2e]/[0.02] via-[#0b3d2e]/[0.04] to-[#0b3d2e]/[0.02]" />
        <div className="absolute inset-0 ethiopian-cross" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-14 gap-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Just Dropped
              </span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#0b3d2e]">
                New Arrivals
              </h2>
              <p className="text-muted-foreground max-w-md">
                Freshly woven and delivered directly from the looms of Shiro Meda.
              </p>
            </div>
            <Link
              href="/shop"
              className="group flex items-center gap-2 text-sm font-bold text-[#0b3d2e] bg-[#0b3d2e]/5 hover:bg-[#0b3d2e] hover:text-white px-6 py-3 rounded-full transition-all duration-300"
            >
              View All
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ WHY CHOOSE US ═══════ */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Why Tilet
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#0b3d2e]">
            The Tilet Promise
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "Verified Artisans",
              desc: "Every seller is personally vetted from the Shiro Meda market clusters.",
            },
            {
              icon: CreditCard,
              title: "Secure Payment",
              desc: "Bank-grade encryption for all transactions, local and international.",
            },
            {
              icon: Globe,
              title: "Global Shipping",
              desc: "Fast, reliable delivery to 150+ countries with tracking included.",
            },
            {
              icon: Award,
              title: "Quality Certified",
              desc: "Hand-inspected fabric quality and authenticity on every piece.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="group relative bg-card p-8 rounded-2xl border border-[#0b3d2e]/5 hover:border-gold/20 hover-lift text-center transition-all duration-500"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0b3d2e]/10 to-[#0b3d2e]/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-[#0b3d2e] group-hover:to-[#2d6a4f] group-hover:shadow-lg group-hover:shadow-[#0b3d2e]/20 transition-all duration-500">
                  <item.icon className="h-6 w-6 text-[#0b3d2e] group-hover:text-white transition-colors duration-500" />
                </div>
                <h4 className="font-serif font-bold text-lg mb-3">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="py-24 lg:py-32 bg-[#0b3d2e] text-white relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Testimonials
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold">
              Loved Worldwide
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                quote: "The craftsmanship is extraordinary. My Habesha Kemis arrived beautifully packaged — it felt like receiving a piece of Ethiopian history.",
                author: "Sarah M.",
                location: "London, UK",
                stars: 5,
              },
              {
                quote: "I've been searching for authentic Ethiopian textiles for years. Tilet connected me directly with the artisans. The quality is unmatched.",
                author: "James K.",
                location: "Toronto, Canada",
                stars: 5,
              },
              {
                quote: "As an Ethiopian abroad, Tilet brings me closer to home. The Tilfi dress I ordered was exactly as described — pure perfection.",
                author: "Bethlehem A.",
                location: "Washington, D.C.",
                stars: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="glass-dark rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="h-8 w-8 text-gold/30 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.stars }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.author}</p>
                    <p className="text-white/40 text-xs">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ NEWSLETTER CTA ═══════ */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 ethiopian-cross" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-4">
            Newsletter
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#0b3d2e] mb-4">
            Stay Connected to the Source
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Join our community and be the first to know about new arrivals,
            artisan stories, and exclusive heritage drops.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              className="flex-1 px-6 py-4 rounded-xl bg-[#0b3d2e]/5 border border-[#0b3d2e]/10 focus:ring-2 focus:ring-gold/30 focus:border-gold/30 placeholder:text-[#0b3d2e]/30 text-sm transition-all"
              placeholder="Your email address"
              type="email"
            />
            <Button className="px-8 py-4 bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] hover:opacity-90 text-white font-bold rounded-xl h-auto shadow-lg shadow-[#0b3d2e]/20 transition-all group">
              Subscribe
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </>
  );
}
