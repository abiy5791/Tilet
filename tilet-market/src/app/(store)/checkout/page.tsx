"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Minus,
  Plus,
  Trash2,
  ShieldCheck,
  Truck,
  Smartphone,
  Wallet,
  CreditCard,
  Banknote,
  ArrowRight,
  Lock,
  ShoppingBag,
  MapPin,
  Check,
  Package,
} from "lucide-react";
import { cartItems as initialCartItems } from "@/lib/mock-data";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState(
    initialCartItems.map((item) => ({ ...item }))
  );
  const [paymentMethod, setPaymentMethod] = useState("telebirr");

  const updateQuantity = (index: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = 15;
  const tax = subtotal * 0.15;
  const total = subtotal + shipping + tax;

  const paymentMethods = [
    { id: "telebirr", label: "Telebirr", icon: Smartphone, desc: "Mobile Money" },
    { id: "chapa", label: "Chapa", icon: Wallet, desc: "Digital Wallet" },
    { id: "card", label: "Card", icon: CreditCard, desc: "Debit / Credit" },
    { id: "cash", label: "Cash", icon: Banknote, desc: "On Delivery" },
  ];

  const steps = [
    { num: 1, label: "Cart", done: true },
    { num: 2, label: "Shipping", done: false },
    { num: 3, label: "Payment", done: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-0 mb-14">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                  step.done
                    ? "bg-[#0b3d2e] text-white"
                    : "bg-[#0b3d2e]/5 text-[#0b3d2e]/40"
                }`}
              >
                {step.done ? <Check className="h-4 w-4" /> : step.num}
              </div>
              <span
                className={`text-xs font-bold uppercase tracking-[0.15em] ${
                  step.done ? "text-[#0b3d2e]" : "text-[#0b3d2e]/40"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-16 sm:w-24 h-px bg-[#0b3d2e]/10 mx-4" />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left Column */}
        <div className="flex-1 space-y-12">
          {/* Shopping Bag */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
                  Your Cart
                </span>
                <h2 className="text-3xl font-serif font-bold text-[#0b3d2e]">
                  Shopping Bag
                </h2>
              </div>
              <span className="text-xs font-bold bg-[#0b3d2e]/5 text-[#0b3d2e] px-3 py-1.5 rounded-lg">
                {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
              </span>
            </div>
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item.product.id}
                  className="flex gap-5 p-5 bg-card rounded-2xl border border-[#0b3d2e]/5 hover-lift transition-all duration-500 group"
                >
                  <div className="w-28 h-28 rounded-xl overflow-hidden shrink-0 relative">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between py-0.5">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h3 className="font-bold text-sm text-[#0b3d2e]">
                            {item.product.name}
                          </h3>
                          <p className="text-muted-foreground text-xs mt-1">
                            <span className="text-gold font-semibold">{item.product.seller.shopName}</span>
                            {" "}&middot; Size: {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="p-2 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#0b3d2e]/10 rounded-xl overflow-hidden bg-[#0b3d2e]/[0.02]">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#0b3d2e]/5 transition-colors"
                        >
                          <Minus className="h-3 w-3 text-[#0b3d2e]/60" />
                        </button>
                        <span className="px-3 font-bold text-sm text-[#0b3d2e]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#0b3d2e]/5 transition-colors"
                        >
                          <Plus className="h-3 w-3 text-[#0b3d2e]/60" />
                        </button>
                      </div>
                      <span className="text-base font-bold text-[#0b3d2e]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {cartItems.length === 0 && (
                <div className="text-center py-20 bg-card rounded-2xl border border-[#0b3d2e]/5">
                  <div className="w-16 h-16 bg-[#0b3d2e]/5 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <ShoppingBag className="h-7 w-7 text-[#0b3d2e]/30" />
                  </div>
                  <p className="text-[#0b3d2e] font-semibold mb-1">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Discover handcrafted Ethiopian pieces
                  </p>
                  <Link href="/shop">
                    <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl px-8 font-semibold gap-2">
                      Continue Shopping
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Shipping & Payment */}
          {cartItems.length > 0 && (
            <section className="space-y-10">
              {/* Shipping Details */}
              <div className="bg-card p-7 rounded-2xl border border-[#0b3d2e]/5">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] text-white flex items-center justify-center rounded-xl font-bold text-sm shadow-md shadow-[#0b3d2e]/20">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-serif font-bold text-[#0b3d2e]">
                      Shipping Details
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.15em]">
                      Where should we deliver?
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                      Full Name
                    </Label>
                    <Input placeholder="Abebe Bikila" className="rounded-xl border-[#0b3d2e]/10 focus:border-[#0b3d2e] h-11" />
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                      Phone Number
                    </Label>
                    <Input type="tel" placeholder="+251 911 000 000" className="rounded-xl border-[#0b3d2e]/10 focus:border-[#0b3d2e] h-11" />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                      Delivery Address
                    </Label>
                    <Textarea
                      placeholder="Bole Sub-city, Woreda 03, House No. 123..."
                      rows={3}
                      className="rounded-xl border-[#0b3d2e]/10 focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-card p-7 rounded-2xl border border-[#0b3d2e]/5">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-9 h-9 bg-gradient-to-br from-gold to-gold-dark text-[#0b3d2e] flex items-center justify-center rounded-xl font-bold text-sm shadow-md shadow-gold/20">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-serif font-bold text-[#0b3d2e]">
                      Payment Method
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.15em]">
                      Choose how to pay
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {paymentMethods.map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`relative flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 transition-all duration-300 ${
                        paymentMethod === pm.id
                          ? "border-[#0b3d2e] bg-[#0b3d2e]/5 shadow-md shadow-[#0b3d2e]/10"
                          : "border-[#0b3d2e]/10 hover:border-[#0b3d2e]/30 hover:bg-[#0b3d2e]/[0.02]"
                      }`}
                    >
                      {paymentMethod === pm.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-[#0b3d2e] rounded-md flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                      <pm.icon className={`h-7 w-7 ${paymentMethod === pm.id ? "text-[#0b3d2e]" : "text-[#0b3d2e]/40"}`} />
                      <div className="text-center">
                        <span className="text-xs font-bold block text-[#0b3d2e]">
                          {pm.label}
                        </span>
                        <span className="text-[9px] text-muted-foreground">
                          {pm.desc}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Order Summary */}
        {cartItems.length > 0 && (
          <aside className="lg:w-[380px]">
            <div className="sticky top-28 bg-card p-7 rounded-2xl border border-[#0b3d2e]/5 shadow-lg shadow-[#0b3d2e]/5">
              <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold mb-6">
                Order Summary
              </h3>

              {/* Mini items list */}
              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 relative bg-slate-50">
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#0b3d2e] truncate">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold text-[#0b3d2e]">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="bg-[#0b3d2e]/5" />

              <div className="space-y-3 my-6 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#0b3d2e]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#0b3d2e]">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (15% VAT)</span>
                  <span className="font-semibold text-[#0b3d2e]">${tax.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="bg-[#0b3d2e]/5" />

              <div className="flex justify-between items-end my-6">
                <span className="text-sm font-bold text-[#0b3d2e]">Total</span>
                <span className="text-2xl font-bold text-[#0b3d2e]">
                  ${total.toFixed(2)}
                </span>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <Input
                    placeholder="Promo code"
                    className="rounded-xl border-[#0b3d2e]/10 pr-20 h-11"
                  />
                  <Button
                    size="sm"
                    className="absolute right-1.5 top-1.5 bg-[#0b3d2e] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg px-4 h-8"
                  >
                    Apply
                  </Button>
                </div>
                <Button className="w-full bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white font-bold py-6 rounded-xl shadow-lg shadow-[#0b3d2e]/20 text-base gap-2 group">
                  Confirm & Pay
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-[9px] text-center text-muted-foreground uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 pt-1">
                  <Lock className="h-3 w-3" />
                  Secure encrypted checkout
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-[#0b3d2e]/5 space-y-4">
                {[
                  { icon: ShieldCheck, title: "Artisan Protection", desc: "Directly supports local Ethiopian makers" },
                  { icon: Truck, title: "Fast Delivery", desc: "24-48h in Addis, 7-10 days worldwide" },
                  { icon: Package, title: "Easy Returns", desc: "30-day hassle-free return policy" },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-3.5 w-3.5 text-gold" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-[#0b3d2e]">{item.title}</p>
                      <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
