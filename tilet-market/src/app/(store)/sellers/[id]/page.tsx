import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products, sellers } from "@/lib/mock-data";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Calendar,
  MapPin,
  Star,
  Store,
  TrendingUp,
} from "lucide-react";

export default async function SellerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const seller = sellers.find((item) => item.id === id);

  if (!seller) {
    notFound();
  }

  const sellerProducts = products.filter((product) => product.seller.id === seller.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-12">
      <Link
        href="/sellers"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3d2e] hover:text-gold transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Sellers
      </Link>

      <section className="rounded-3xl border border-[#0b3d2e]/10 bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] p-8 lg:p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 ethiopian-cross opacity-20" />
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2">
            <Badge className="mb-4 bg-gold text-[#0b3d2e] border-none uppercase tracking-[0.2em] text-[10px] font-bold px-3 py-1.5 rounded-lg">
              Seller Profile
            </Badge>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold leading-tight mb-3">
              {seller.shopName}
            </h1>
            <p className="text-white/85 text-base lg:text-lg mb-6">{seller.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                <p className="text-white/70 mb-1">Rating</p>
                <p className="font-bold inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-current text-gold" />
                  {seller.rating}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                <p className="text-white/70 mb-1">Sales</p>
                <p className="font-bold inline-flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5 text-gold" />
                  {seller.totalSales.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                <p className="text-white/70 mb-1">Location</p>
                <p className="font-bold inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  Addis Ababa
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                <p className="text-white/70 mb-1">Joined</p>
                <p className="font-bold inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-gold" />
                  {new Date(seller.joinedDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/20 relative shrink-0">
                <Image src={seller.avatar} alt={seller.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-lg font-bold leading-tight">{seller.name}</p>
                <p className="text-xs text-white/80 mt-1">{seller.shopName}</p>
                {seller.verified && (
                  <p className="inline-flex items-center gap-1 text-[10px] mt-2 uppercase tracking-[0.14em] font-semibold text-gold">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified Seller
                  </p>
                )}
              </div>
            </div>
            <div className="mt-6 space-y-2 text-xs text-white/85">
              <p className="inline-flex items-center gap-2">
                <Store className="h-3.5 w-3.5 text-gold" />
                {sellerProducts.length} active products
              </p>
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {seller.location}
              </p>
            </div>
            <Link href="/auth" className="inline-block mt-6 w-full">
              <Button className="w-full bg-gold hover:bg-gold-dark text-[#0b3d2e] rounded-xl font-bold gap-2">
                Contact Seller
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
              Seller Catalog
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0b3d2e]">
              Products by {seller.shopName}
            </h2>
          </div>
          <Badge className="bg-[#0b3d2e]/5 text-[#0b3d2e] border-none rounded-lg px-3 py-1.5 text-xs font-semibold">
            {sellerProducts.length} items
          </Badge>
        </div>

        {sellerProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#0b3d2e]/20 p-12 text-center bg-[#0b3d2e]/[0.02]">
            <p className="text-sm font-semibold text-[#0b3d2e] mb-1">No products yet</p>
            <p className="text-xs text-muted-foreground">This seller has not published items yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
