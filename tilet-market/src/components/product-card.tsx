"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  StarHalf,
  ShoppingCart,
  Heart,
  Eye,
} from "lucide-react";
import type { Product } from "@/lib/mock-data";

function StarRating({ rating, count }: { rating: number; count: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-gold">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
        {hasHalf && <StarHalf className="h-3.5 w-3.5 fill-current" />}
      </div>
      <span className="text-[11px] text-muted-foreground ml-1">({count})</span>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();

  return (
    <Link
      href={`/product/${product.id}`}
      className="group bg-card rounded-2xl overflow-hidden hover-lift border border-[#0b3d2e]/[0.04] hover:border-gold/20 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-50">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Quick action buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl text-[#0b3d2e]/70 hover:text-red-500 shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
            onClick={(e) => e.preventDefault()}
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl text-[#0b3d2e]/70 hover:text-[#0b3d2e] shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:scale-110"
            onClick={(e) => e.preventDefault()}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-[#0b3d2e] text-white border-none text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg shadow-lg">
              New
            </Badge>
          )}
          {product.originalPrice && (
            <Badge className="bg-gold text-[#0b3d2e] border-none text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg shadow-lg">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </Badge>
          )}
        </div>

        {/* Add to Cart — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <Button
            className="w-full bg-[#0b3d2e]/95 backdrop-blur-sm hover:bg-[#0b3d2e] text-white rounded-xl font-semibold text-xs uppercase tracking-wider py-5 shadow-xl gap-2"
            onClick={(e) => e.preventDefault()}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 space-y-2.5">
        <div className="flex justify-between items-start gap-2">
          <div className="min-w-0">
            <button
              type="button"
              className="text-[10px] uppercase tracking-[0.15em] font-semibold text-gold truncate hover:text-[#0b3d2e] transition-colors"
              onClick={(e) => {
                e.preventDefault();
                router.push(`/sellers/${product.seller.id}`);
              }}
            >
              {product.seller.shopName}
            </button>
            <h3 className="font-serif font-bold text-[15px] leading-snug mt-0.5 group-hover:text-[#0b3d2e] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </div>
        </div>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-[#0b3d2e]">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
