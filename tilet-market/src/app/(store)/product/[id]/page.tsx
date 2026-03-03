"use client";

import { useState } from "react";
import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  StarHalf,
  Heart,
  ShoppingCart,
  Truck,
  Package,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  Share2,
  ZoomIn,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react";
import { products, reviews as allReviews } from "@/lib/mock-data";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const productReviews = allReviews.filter((r) => r.productId === id);
  const relatedProducts = products
    .filter((p) => p.id !== id && p.category === product?.category)
    .slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="w-20 h-20 bg-[#0b3d2e]/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Package className="h-8 w-8 text-[#0b3d2e]/30" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-[#0b3d2e] mb-3">
          Product Not Found
        </h1>
        <p className="text-muted-foreground mb-8">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/shop">
          <Button className="bg-[#0b3d2e] text-white rounded-xl px-8">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  function StarRating({ rating }: { rating: number }) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    return (
      <div className="flex text-gold">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
        {hasHalf && <StarHalf className="h-4 w-4 fill-current" />}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-xs text-muted-foreground items-center gap-2">
        <Link href="/" className="hover:text-[#0b3d2e] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="hover:text-[#0b3d2e] transition-colors">
          Shop
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-[#0b3d2e] font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[600px]">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`min-w-[72px] h-20 md:h-24 rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                  selectedImage === index
                    ? "border-[#0b3d2e] shadow-md shadow-[#0b3d2e]/10"
                    : "border-transparent opacity-60 hover:opacity-100 hover:border-[#0b3d2e]/20"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                  width={72}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 group relative overflow-hidden rounded-2xl bg-slate-50 aspect-[3/4]">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image Actions */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:scale-110 transition-transform">
                <ZoomIn className="h-4 w-4 text-[#0b3d2e]" />
              </button>
              <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:scale-110 transition-transform hover:text-red-500">
                <Heart className="h-4 w-4" />
              </button>
              <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:scale-110 transition-transform">
                <Share2 className="h-4 w-4 text-[#0b3d2e]" />
              </button>
            </div>

            {/* Badges */}
            {product.originalPrice && (
              <Badge className="absolute top-4 left-4 bg-gold text-[#0b3d2e] border-none text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg shadow-lg">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </Badge>
            )}
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex flex-col lg:sticky lg:top-28 lg:self-start">
          {/* Header */}
          <div className="pb-6 border-b border-[#0b3d2e]/5">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-[#0b3d2e]/5 text-[#0b3d2e] border-none text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-lg">
                Heritage Edition
              </Badge>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e] mb-3 leading-tight">
              {product.name}
            </h2>
            <p className="text-muted-foreground text-sm">
              By{" "}
              <Link
                href={`/sellers/${product.seller.id}`}
                className="text-[#0b3d2e] font-semibold hover:text-gold transition-colors"
              >
                {product.seller.shopName}
              </Link>
              <span className="inline-flex items-center gap-1 ml-2 text-[10px] text-gold">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </span>
            </p>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#0b3d2e]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <Badge className="bg-gold/10 text-gold border-none text-xs font-bold">
                    Save ${(product.originalPrice - product.price).toFixed(0)}
                  </Badge>
                </>
              )}
            </div>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-3">
              <StarRating rating={product.rating} />
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold text-[#0b3d2e]">{product.rating}</span> ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div className="py-8 space-y-7">
            {/* Size Selector */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e]">
                  Select Size
                </span>
                <button className="text-xs text-gold font-semibold hover:underline transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm font-semibold border rounded-xl transition-all duration-300 ${
                      selectedSize === size
                        ? "border-[#0b3d2e] bg-[#0b3d2e] text-white shadow-md shadow-[#0b3d2e]/20"
                        : "border-[#0b3d2e]/10 text-[#0b3d2e]/70 hover:border-[#0b3d2e]/30 hover:bg-[#0b3d2e]/5"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e] block mb-4">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[#0b3d2e]/10 rounded-xl overflow-hidden bg-[#0b3d2e]/[0.02]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-[#0b3d2e]/5 transition-colors"
                >
                  <Minus className="h-4 w-4 text-[#0b3d2e]/60" />
                </button>
                <span className="px-6 font-bold text-[#0b3d2e] min-w-[48px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-[#0b3d2e]/5 transition-colors"
                >
                  <Plus className="h-4 w-4 text-[#0b3d2e]/60" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white py-6 rounded-xl font-bold text-base hover:opacity-90 shadow-lg shadow-[#0b3d2e]/20 group gap-2 transition-all">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button className="bg-gold text-[#0b3d2e] py-6 rounded-xl font-bold text-base hover:bg-gold-dark shadow-lg shadow-gold/20 group gap-2 transition-all">
                Buy Now
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="border-t border-[#0b3d2e]/5 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Truck, title: "Free Shipping", desc: "7-10 days globally" },
              { icon: Package, title: "Easy Returns", desc: "30-day policy" },
              { icon: ShieldCheck, title: "Authentic", desc: "Artisan verified" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3 bg-[#0b3d2e]/[0.02] rounded-xl p-3">
                <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <item.icon className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0b3d2e] leading-none">{item.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ Description & Story ═══ */}
      <div className="mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-1 bg-gradient-to-b from-[#0b3d2e] to-gold rounded-full" />
              <h3 className="text-2xl font-serif font-bold text-[#0b3d2e]">
                The Design Story
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed text-[15px]">
              {product.description}
            </p>
          </section>

          <section className="relative bg-gradient-to-br from-[#0b3d2e]/[0.03] to-gold/[0.03] p-8 lg:p-10 rounded-2xl border border-[#0b3d2e]/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#0b3d2e] to-gold rounded-r-full" />
            <h3 className="text-xl font-serif font-bold text-[#0b3d2e] mb-4">
              The Heritage of Handweaving
            </h3>
            <p className="text-muted-foreground italic leading-relaxed">
              &ldquo;In Ethiopian culture, the Habesha Kemis represents the
              identity of the wearer. The patterns at the hem (the
              &apos;Tilet&apos;) tell stories of community, nature, and lineage.
              By wearing this piece, you are supporting a 3,000-year-old
              artisanal tradition.&rdquo;
            </p>
            <div className="mt-8 flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center text-gold font-bold text-lg">
                {product.seller.name.charAt(0)}
              </div>
              <div>
                <Link
                  href={`/sellers/${product.seller.id}`}
                  className="font-bold text-[#0b3d2e] hover:text-gold transition-colors"
                >
                  {product.seller.name}
                </Link>
                <p className="text-[10px] text-gold uppercase tracking-[0.2em] font-bold">
                  Master Weaver
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-card p-6 lg:p-7 rounded-2xl border border-[#0b3d2e]/5">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-gold mb-5">Product Details</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Material", value: product.material },
                { label: "Craft Time", value: product.craftTime },
                { label: "Region", value: product.region },
                { label: "Category", value: product.category.replace("-", " ") },
                { label: "Origin", value: "Handmade in Ethiopia" },
              ].map((spec) => (
                <li
                  key={spec.label}
                  className="flex justify-between py-2.5 border-b border-[#0b3d2e]/5 last:border-0"
                >
                  <span className="text-muted-foreground text-xs">{spec.label}</span>
                  <span className="font-semibold capitalize text-xs text-[#0b3d2e]">{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ═══ Reviews ═══ */}
      <section className="mt-24 lg:mt-32 pt-16 border-t border-[#0b3d2e]/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
              Reviews
            </span>
            <h3 className="text-3xl font-serif font-bold text-[#0b3d2e]">
              Customer Experiences
            </h3>
          </div>
          <Button className="bg-[#0b3d2e] text-white rounded-xl px-6 font-semibold gap-2">
            Write a Review
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(productReviews.length > 0 ? productReviews : allReviews.slice(0, 3)).map(
            (review) => (
              <div
                key={review.id}
                className="bg-card p-7 rounded-2xl border border-[#0b3d2e]/5 hover-lift transition-all duration-500"
              >
                <div className="flex gap-1 text-gold mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-bold text-sm mb-2 text-[#0b3d2e]">
                  &ldquo;{review.title}&rdquo;
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                  {review.content}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#0b3d2e]/5">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center font-bold text-gold text-xs">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0b3d2e]">{review.author}</p>
                    {review.verified && (
                      <p className="text-[10px] text-gold flex items-center gap-1">
                        <Check className="h-2.5 w-2.5" />
                        Verified Buyer
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ═══ Related Products ═══ */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 lg:mt-32 mb-16">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
                Discover More
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#0b3d2e]">You May Also Like</h3>
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 border border-[#0b3d2e]/10 rounded-xl hover:bg-[#0b3d2e]/5 transition-colors">
                <ChevronLeft className="h-4 w-4 text-[#0b3d2e]" />
              </button>
              <button className="p-2.5 border border-[#0b3d2e]/10 rounded-xl hover:bg-[#0b3d2e]/5 transition-colors">
                <ChevronRight className="h-4 w-4 text-[#0b3d2e]" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((rp) => (
              <Link key={rp.id} href={`/product/${rp.id}`} className="group cursor-pointer hover-lift">
                <div className="relative overflow-hidden rounded-2xl bg-slate-50 aspect-[3/4] mb-4">
                  <Image
                    src={rp.images[0]}
                    alt={rp.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="font-semibold text-sm mb-1 group-hover:text-[#0b3d2e] transition-colors">
                  {rp.name}
                </h4>
                <p className="text-[#0b3d2e] font-bold text-sm">
                  ${rp.price.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
