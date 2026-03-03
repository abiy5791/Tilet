"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Diamond,
  Award,
  Mail,
  Lock,
  User,
  Store,
  ArrowRight,
} from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isSeller, setIsSeller] = useState(false);

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-[#fdfcf9]">
      {/* Left Side: Brand Image */}
      <div className="relative hidden lg:flex lg:w-1/2 bg-[#0b3d2e] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-70">
          <Image
            src="https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=1200&h=1600&fit=crop"
            alt="Ethiopian traditional textile close-up"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e]/90 via-[#0b3d2e]/35 to-[#0b3d2e]/55 z-10" />
        <div className="relative z-20 px-12 text-center max-w-xl">
          <div className="mb-8 flex justify-center">
            <div className="bg-gold p-3 rounded-2xl shadow-xl shadow-gold/30">
              <Award className="h-10 w-10 text-[#0b3d2e]" />
            </div>
          </div>
          <h1 className="font-serif text-5xl text-white mb-6 leading-tight">
            Join the Heritage
          </h1>
          <p className="text-white/85 text-lg leading-relaxed mb-8">
            Elevate your craft. Connect with a global audience of connoisseurs
            who value the soul of handmade luxury.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-[0.2em] text-white/90 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Ethiopian Craftsmanship
          </div>
        </div>
        <div className="absolute inset-0 cultural-pattern pointer-events-none" />
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex w-full flex-col lg:w-1/2 bg-[#fdfcf9]">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-6 lg:px-12 border-b border-[#0b3d2e]/5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] flex items-center justify-center text-white shadow-md shadow-[#0b3d2e]/20">
              <Diamond className="h-4 w-4" />
            </div>
            <h2 className="text-[#0b3d2e] text-xl font-bold tracking-tight">
              Tilet
            </h2>
          </Link>
          <button
            onClick={() => setIsSeller(!isSeller)}
            className="text-[#0b3d2e]/70 text-xs font-bold uppercase tracking-[0.12em] hover:text-gold transition-colors"
          >
            {isSeller ? "Register as Buyer" : "Register as Seller"}
          </button>
        </header>

        <main className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-24">
          <div className="w-full max-w-md mx-auto">
            {/* Toggle Tabs */}
            <div className="flex h-12 w-full items-center justify-center rounded-xl bg-[#0b3d2e]/5 p-1 mb-10">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex h-full grow items-center justify-center rounded-lg px-4 text-sm font-semibold transition-all ${
                  isLogin
                    ? "bg-white shadow-sm text-[#0b3d2e]"
                    : "text-[#0b3d2e]/60 hover:text-[#0b3d2e]"
                }`}
              >
                {isSeller ? "Seller Login" : "Sign In"}
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex h-full grow items-center justify-center rounded-lg px-4 text-sm font-medium transition-all ${
                  !isLogin
                    ? "bg-white shadow-sm text-[#0b3d2e]"
                    : "text-[#0b3d2e]/60 hover:text-[#0b3d2e]"
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="mb-8 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold block mb-2">
                {isSeller ? "Seller Account" : "Marketplace Access"}
              </span>
              <h3 className="font-serif text-3xl text-[#0b3d2e] mb-2">
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </h3>
              <p className="text-muted-foreground">
                {isLogin
                  ? isSeller
                    ? "Access your artisan dashboard"
                    : "Continue shopping heritage fashion"
                  : isSeller
                    ? "Start selling your crafts to the world"
                    : "Join our community of heritage lovers"}
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Registration fields */}
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Your name"
                        className="pl-12 py-3.5 rounded-xl border-[#0b3d2e]/10 h-11"
                      />
                    </div>
                  </div>
                  {isSeller && (
                    <div>
                      <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                        Shop Name
                      </Label>
                      <div className="relative">
                        <Store className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Your atelier"
                          className="pl-12 py-3.5 rounded-xl border-[#0b3d2e]/10 h-11"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Email */}
              <div>
                <Label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                  Email or Username
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Enter your credentials"
                    className="pl-12 py-3.5 rounded-xl border-[#0b3d2e]/10 h-11"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label className="text-xs font-bold uppercase tracking-[0.1em] text-[#0b3d2e]">
                    Password
                  </Label>
                  {isLogin && (
                    <a
                      href="#"
                      className="text-xs font-medium text-gold hover:underline"
                    >
                      Forgot Password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="pl-12 py-3.5 rounded-xl border-[#0b3d2e]/10 h-11"
                  />
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-center gap-3 pt-1">
                <Checkbox id="terms" />
                <label
                  htmlFor="terms"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-[#0b3d2e] font-semibold underline underline-offset-2"
                  >
                    {isSeller
                      ? "Artisan Terms & Conditions"
                      : "Terms & Conditions"}
                  </a>
                </label>
              </div>

              {/* Submit */}
              <Link href={isSeller ? "/seller/dashboard" : "/"}>
                <Button className="w-full py-6 bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-[#0b3d2e]/20 text-base gap-2">
                  {isLogin ? "Sign In" : "Create Account"}
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </form>

            <div className="mt-10">
              <div className="h-px bg-gradient-to-r from-transparent via-[#0b3d2e]/15 to-transparent mb-8" />
              <div className="flex flex-col items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  {isSeller ? "Want to shop instead?" : "Are you a seller?"}
                </p>
                <button
                  onClick={() => setIsSeller(!isSeller)}
                  className="px-8 py-2.5 border border-[#0b3d2e]/20 rounded-xl text-[#0b3d2e] text-sm font-semibold hover:bg-[#0b3d2e] hover:text-white transition-all"
                >
                  {isSeller
                    ? "Return to Marketplace"
                    : "Open Seller Account"}
                </button>
              </div>
            </div>
          </div>
        </main>

        <footer className="px-6 py-8 text-center lg:px-12">
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-semibold">
            &copy; 2026 Tilet Market &bull; Excellence in Craftsmanship
          </p>
        </footer>
      </div>
    </div>
  );
}
