"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products, sellers } from "@/lib/mock-data";
import {
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Store,
  TrendingUp,
  Star,
  MapPin,
  Calendar,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const perks = [
  {
    icon: Globe2,
    title: "Global storefront",
    description: "Reach international buyers looking for authentic Ethiopian craftsmanship.",
  },
  {
    icon: TrendingUp,
    title: "Growth tools",
    description: "Use analytics and dashboard insights to improve listings and sales.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted platform",
    description: "Operate in a marketplace focused on quality, authenticity, and fairness.",
  },
];

const steps = [
  "Create your seller account",
  "Set up your artisan profile and shop story",
  "Upload products with sizes, materials, and photos",
  "Start receiving orders from local and global buyers",
];

export default function SellersPage() {
  const [selectedSellerId, setSelectedSellerId] = useState(sellers[0]?.id ?? "");

  const selectedSeller = useMemo(
    () => sellers.find((seller) => seller.id === selectedSellerId) ?? sellers[0],
    [selectedSellerId]
  );

  const selectedSellerProducts = useMemo(
    () =>
      products.filter(
        (product) => product.seller.id === selectedSeller?.id
      ),
    [selectedSeller]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      <section className="relative overflow-hidden rounded-3xl border border-[#0b3d2e]/10 bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] px-8 py-16 lg:px-16 lg:py-20 text-white">
        <div className="absolute inset-0 ethiopian-cross opacity-20" />
        <div className="relative max-w-3xl">
          <Badge className="mb-4 bg-gold text-[#0b3d2e] border-none uppercase tracking-[0.2em] text-[10px] font-bold px-3 py-1.5 rounded-lg">
            For Sellers
          </Badge>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold leading-tight mb-5">
            Grow Your Ethiopian Fashion Business on Tilet
          </h1>
          <p className="text-white/85 text-base lg:text-lg leading-relaxed mb-8">
            Join a curated marketplace built for artisans and heritage brands. Sell handcrafted pieces with confidence and connect with customers who value your work.
          </p>
          <Link href="/auth">
            <Button className="bg-gold hover:bg-gold-dark text-[#0b3d2e] rounded-xl px-6 h-11 font-bold gap-2">
              <Store className="h-4 w-4" />
              Start Selling
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {perks.map((perk) => (
          <div key={perk.title} className="bg-card rounded-2xl border border-[#0b3d2e]/5 p-7 hover-lift transition-all duration-500">
            <div className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
              <perk.icon className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">{perk.title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{perk.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
              Artisan Directory
            </span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e]">
              Meet Our Verified Sellers
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
              Select a seller to view their profile and available handcrafted products.
            </p>
          </div>
          <Badge className="bg-[#0b3d2e]/5 text-[#0b3d2e] border-none rounded-lg px-3 py-1.5 text-xs font-semibold">
            {sellers.length} Verified Sellers
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sellers.map((seller) => {
            const isActive = seller.id === selectedSeller?.id;
            const itemCount = products.filter((product) => product.seller.id === seller.id).length;
            return (
              <button
                key={seller.id}
                onClick={() => setSelectedSellerId(seller.id)}
                className={`text-left rounded-2xl border p-5 transition-all duration-300 ${
                  isActive
                    ? "border-[#0b3d2e] bg-[#0b3d2e]/5 shadow-md shadow-[#0b3d2e]/10"
                    : "border-[#0b3d2e]/10 bg-card hover:border-[#0b3d2e]/30 hover:bg-[#0b3d2e]/[0.02]"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#0b3d2e]/5 relative shrink-0">
                    <Image
                      src={seller.avatar}
                      alt={seller.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {seller.verified && (
                    <BadgeCheck className="h-4 w-4 text-gold" />
                  )}
                </div>
                <p className="text-sm font-bold text-[#0b3d2e] leading-tight">
                  {seller.shopName}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{seller.name}</p>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-gold font-semibold">
                    <Star className="h-3 w-3 fill-current" />
                    {seller.rating}
                  </span>
                  <span className="text-[#0b3d2e]/70">{itemCount} items</span>
                </div>
                <Link
                  href={`/sellers/${seller.id}`}
                  className="inline-flex items-center gap-1 mt-3 text-[11px] font-semibold text-[#0b3d2e] hover:text-gold transition-colors"
                  onClick={(event) => event.stopPropagation()}
                >
                  View profile
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </button>
            );
          })}
        </div>

        {selectedSeller && (
          <div className="rounded-3xl border border-[#0b3d2e]/10 bg-card p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
              <div className="lg:col-span-1">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#0b3d2e]/5 relative shrink-0">
                    <Image
                      src={selectedSeller.avatar}
                      alt={selectedSeller.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                      Selected Seller
                    </p>
                    <h3 className="text-2xl font-serif font-bold text-[#0b3d2e] leading-tight">
                      {selectedSeller.shopName}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{selectedSeller.name}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {selectedSeller.description}
                </p>

                <div className="space-y-2.5 text-xs text-muted-foreground">
                  <p className="inline-flex items-center gap-2">
                    <Star className="h-3.5 w-3.5 text-gold fill-current" />
                    <span>
                      <span className="font-semibold text-[#0b3d2e]">{selectedSeller.rating}</span> average rating
                    </span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {selectedSeller.location}
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <TrendingUp className="h-3.5 w-3.5 text-gold" />
                    {selectedSeller.totalSales.toLocaleString()} total sales
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    Joined {new Date(selectedSeller.joinedDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                  </p>
                </div>

                <Link href="/auth" className="inline-block mt-6">
                  <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl font-semibold h-11 px-6 gap-2">
                    Contact Seller
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href={`/sellers/${selectedSeller.id}`} className="inline-block mt-3 ml-0 sm:ml-3">
                  <Button
                    variant="outline"
                    className="border-[#0b3d2e]/20 text-[#0b3d2e] rounded-xl font-semibold h-11 px-6 gap-2"
                  >
                    Full Profile
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-lg font-bold text-[#0b3d2e]">Products by {selectedSeller.shopName}</h4>
                  <Badge className="bg-gold/15 text-gold border-none rounded-lg px-3 py-1 text-xs font-semibold">
                    {selectedSellerProducts.length} items
                  </Badge>
                </div>

                {selectedSellerProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {selectedSellerProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-[#0b3d2e]/20 p-8 text-center bg-[#0b3d2e]/[0.02]">
                    <p className="text-sm font-semibold text-[#0b3d2e] mb-1">No products yet</p>
                    <p className="text-xs text-muted-foreground">
                      This seller has not listed any items at the moment.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-3">
            Getting Started
          </span>
          <h3 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e] mb-5">
            Launch your shop in four simple steps
          </h3>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={step} className="flex items-start gap-3 rounded-xl border border-[#0b3d2e]/5 p-4 bg-card">
                <div className="w-7 h-7 rounded-lg bg-[#0b3d2e]/10 text-[#0b3d2e] text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#0b3d2e]/10 bg-[#0b3d2e]/[0.02] p-7 lg:p-8">
          <h4 className="text-lg font-bold text-[#0b3d2e] mb-4">Seller requirements</h4>
          <ul className="space-y-3 text-sm text-muted-foreground mb-8">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Authentic handcrafted products</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Reliable fulfillment and communication</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Clear photos, sizes, and product details</li>
          </ul>
          <Link href="/auth">
            <Button className="w-full bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl h-11 font-semibold">
              Create Seller Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
