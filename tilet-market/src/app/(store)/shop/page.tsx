"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Heart,
  Filter,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
  LayoutGrid,
  X,
  ShoppingCart,
} from "lucide-react";
import { products, categories } from "@/lib/mock-data";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const regions = ["All Regions", "Amhara", "Tigray", "Oromo", "Addis Ababa", "Afar"];

function FilterSidebar({
  selectedCategories,
  toggleCategory,
  selectedSize,
  setSelectedSize,
  selectedRegion,
  setSelectedRegion,
}: {
  selectedCategories: string[];
  toggleCategory: (slug: string) => void;
  selectedSize: string;
  setSelectedSize: (s: string) => void;
  selectedRegion: string;
  setSelectedRegion: (r: string) => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-8 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" /> Refine Your Search
        </h2>

        {/* Categories */}
        <div className="pb-8 mb-8 border-b border-[#0b3d2e]/5">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e] mb-5">
            Category
          </h3>
          <div className="space-y-3">
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center gap-3 cursor-pointer group py-0.5"
              >
                <Checkbox
                  checked={selectedCategories.includes(cat.slug)}
                  onCheckedChange={() => toggleCategory(cat.slug)}
                  className="rounded-md data-[state=checked]:bg-[#0b3d2e] data-[state=checked]:border-[#0b3d2e]"
                />
                <span className="text-sm text-[#0b3d2e]/70 group-hover:text-[#0b3d2e] transition-colors">
                  {cat.name}
                </span>
                <span className="text-[10px] text-muted-foreground ml-auto bg-[#0b3d2e]/5 px-2 py-0.5 rounded-md">
                  {cat.productCount}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Region */}
        <div className="pb-8 mb-8 border-b border-[#0b3d2e]/5">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e] mb-5">
            Region
          </h3>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full rounded-xl border-[#0b3d2e]/10 focus:ring-gold/30">
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Size */}
        <div className="pb-8 mb-8 border-b border-[#0b3d2e]/5">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e] mb-5">
            Size
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(selectedSize === s ? "" : s)}
                className={`h-10 border rounded-xl text-xs font-semibold transition-all duration-300 ${
                  selectedSize === s
                    ? "border-[#0b3d2e] bg-[#0b3d2e] text-white shadow-md shadow-[#0b3d2e]/20"
                    : "border-[#0b3d2e]/10 text-[#0b3d2e]/60 hover:border-[#0b3d2e]/30 hover:bg-[#0b3d2e]/5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Visual */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0b3d2e] mb-5">
            Price Range
          </h3>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="$0"
              className="w-full h-10 rounded-xl border border-[#0b3d2e]/10 px-3 text-sm text-center focus:ring-gold/30 focus:border-gold/30"
            />
            <span className="text-muted-foreground text-xs">to</span>
            <input
              type="text"
              placeholder="$500"
              className="w-full h-10 rounded-xl border border-[#0b3d2e]/10 px-3 text-sm text-center focus:ring-gold/30 focus:border-gold/30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [sortBy, setSortBy] = useState("newest");

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    if (selectedRegion !== "All Regions") {
      filtered = filtered.filter((p) => p.region === selectedRegion);
    }

    if (selectedSize) {
      filtered = filtered.filter((p) => p.sizes.includes(selectedSize));
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [selectedCategories, selectedRegion, selectedSize, sortBy]);

  const activeFilterCount = selectedCategories.length + (selectedSize ? 1 : 0) + (selectedRegion !== "All Regions" ? 1 : 0);

  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
        <Link href="/" className="hover:text-[#0b3d2e] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-[#0b3d2e] font-semibold">Shop</span>
      </nav>

      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e] mb-2">
          Shop Collection
        </h1>
        <p className="text-muted-foreground text-sm max-w-lg">
          Discover handcrafted Ethiopian traditional wear, woven with centuries of heritage.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
        {/* Sidebar - Desktop */}
        <aside className="w-full lg:w-[260px] flex-shrink-0 hidden lg:block">
          <div className="sticky top-28 bg-card p-6 rounded-2xl border border-[#0b3d2e]/5">
            <FilterSidebar
              selectedCategories={selectedCategories}
              toggleCategory={toggleCategory}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
            />
          </div>
        </aside>

        {/* Mobile Filter */}
        <div className="lg:hidden flex gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="gap-2 rounded-xl border-[#0b3d2e]/10 hover:bg-[#0b3d2e]/5 relative">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#0b3d2e] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[320px] overflow-y-auto p-6">
              <div className="mt-4">
                <FilterSidebar
                  selectedCategories={selectedCategories}
                  toggleCategory={toggleCategory}
                  selectedSize={selectedSize}
                  setSelectedSize={setSelectedSize}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Product Content */}
        <section className="flex-grow">
          {/* Sort Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#0b3d2e]/5">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-[#0b3d2e]">{filteredProducts.length}</span> results
            </p>
            <div className="flex items-center gap-3">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] border-[#0b3d2e]/10 rounded-xl text-sm focus:ring-gold/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest Arrivals</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className="inline-flex items-center gap-1.5 bg-[#0b3d2e]/5 text-[#0b3d2e] text-xs font-medium px-3 py-1.5 rounded-full hover:bg-[#0b3d2e]/10 transition-colors"
                >
                  {cat.replace("-", " ")}
                  <X className="h-3 w-3" />
                </button>
              ))}
              {selectedSize && (
                <button
                  onClick={() => setSelectedSize("")}
                  className="inline-flex items-center gap-1.5 bg-[#0b3d2e]/5 text-[#0b3d2e] text-xs font-medium px-3 py-1.5 rounded-full hover:bg-[#0b3d2e]/10 transition-colors"
                >
                  Size: {selectedSize}
                  <X className="h-3 w-3" />
                </button>
              )}
              {selectedRegion !== "All Regions" && (
                <button
                  onClick={() => setSelectedRegion("All Regions")}
                  className="inline-flex items-center gap-1.5 bg-[#0b3d2e]/5 text-[#0b3d2e] text-xs font-medium px-3 py-1.5 rounded-full hover:bg-[#0b3d2e]/10 transition-colors"
                >
                  {selectedRegion}
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group relative flex flex-col cursor-pointer hover-lift"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button
                      className="p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110 hover:text-red-500"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <Badge className="bg-[#0b3d2e] text-white border-none text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-md">
                        New
                      </Badge>
                    )}
                    {product.originalPrice && (
                      <Badge className="bg-gold text-[#0b3d2e] border-none text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-md">
                        Sale
                      </Badge>
                    )}
                  </div>

                  {/* Quick Add */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500">
                    <Button
                      className="w-full bg-white/95 backdrop-blur text-[#0b3d2e] text-xs font-bold uppercase tracking-widest rounded-xl py-5 shadow-xl hover:bg-white gap-2"
                      onClick={(e) => e.preventDefault()}
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Quick Add
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      router.push(`/sellers/${product.seller.id}`);
                    }}
                    className="text-left text-[10px] uppercase tracking-[0.2em] font-semibold text-gold hover:text-[#0b3d2e] transition-colors"
                  >
                    {product.seller.shopName}
                  </button>
                  <h3 className="text-sm font-semibold tracking-tight group-hover:text-[#0b3d2e] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <p className="text-[#0b3d2e] font-bold text-base">
                      ${product.price}
                    </p>
                    {product.originalPrice && (
                      <p className="text-muted-foreground line-through text-sm">
                        ${product.originalPrice}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <div className="w-16 h-16 bg-[#0b3d2e]/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <LayoutGrid className="h-7 w-7 text-[#0b3d2e]/30" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0b3d2e] mb-2">No products found</h3>
              <p className="text-sm text-muted-foreground mb-6">Try adjusting your filters to find what you&apos;re looking for.</p>
              <Button
                variant="outline"
                className="rounded-xl border-[#0b3d2e]/20"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSize("");
                  setSelectedRegion("All Regions");
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="mt-16 pt-8 border-t border-[#0b3d2e]/5 flex items-center justify-between">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-[#0b3d2e] transition-colors group">
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Previous
              </button>
              <div className="flex items-center gap-1">
                {["01", "02", "03"].map((page, i) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                      i === 0
                        ? "bg-[#0b3d2e] text-white shadow-md"
                        : "text-muted-foreground hover:bg-[#0b3d2e]/5"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-[#0b3d2e] transition-colors group">
                Next
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
