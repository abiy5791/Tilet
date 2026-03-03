import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Globe, HeartHandshake, Palette, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      <section className="relative overflow-hidden rounded-3xl border border-[#0b3d2e]/10 bg-gradient-to-br from-[#0b3d2e] to-[#2d6a4f] px-8 py-16 lg:px-16 lg:py-20 text-white">
        <div className="absolute inset-0 ethiopian-cross opacity-20" />
        <div className="relative max-w-3xl">
          <Badge className="mb-4 bg-gold text-[#0b3d2e] border-none uppercase tracking-[0.2em] text-[10px] font-bold px-3 py-1.5 rounded-lg">
            About Tilet
          </Badge>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold leading-tight mb-5">
            Preserving Ethiopian Heritage Through Modern Commerce
          </h1>
          <p className="text-white/85 text-base lg:text-lg leading-relaxed">
            Tilet connects exceptional Ethiopian artisans with customers around the world. Every piece in our marketplace carries cultural meaning, handmade care, and a story worth wearing.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          {
            icon: Palette,
            title: "Authentic Craft",
            text: "We curate handmade garments and textiles that celebrate true Ethiopian artistry.",
          },
          {
            icon: HeartHandshake,
            title: "Fair Value",
            text: "Sellers earn directly from their work, helping local families and workshops thrive.",
          },
          {
            icon: Globe,
            title: "Global Reach",
            text: "Our platform helps heritage fashion reach customers across continents with confidence.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-card rounded-2xl border border-[#0b3d2e]/5 p-7 hover-lift transition-all duration-500"
          >
            <div className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
              <item.icon className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">{item.title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-3">
            Our Mission
          </span>
          <h3 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e] mb-5">
            Build the world’s trusted home for Ethiopian traditional fashion
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            From Habesha Kemis to modern cultural interpretations, we promote quality, transparency, and artisan dignity. We invest in meaningful storytelling and better discovery so every seller can grow their business with pride.
          </p>
          <Link href="/sellers">
            <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl px-6 font-semibold gap-2">
              For Sellers
              <Sparkles className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="rounded-2xl border border-[#0b3d2e]/10 bg-[#0b3d2e]/[0.02] p-7 lg:p-8">
          <h4 className="text-lg font-bold text-[#0b3d2e] mb-4">What we stand for</h4>
          <Separator className="bg-[#0b3d2e]/10 mb-5" />
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>• Cultural respect and design integrity</li>
            <li>• Ethical partnerships with verified artisans</li>
            <li>• Consistent quality and trustworthy customer experience</li>
            <li>• Long-term growth for Ethiopian creative communities</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
