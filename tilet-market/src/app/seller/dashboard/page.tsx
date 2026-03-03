import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Banknote,
  ShoppingBag,
  Users,
  Star,
  ArrowUpRight,
  Package,
  Mail,
  Settings,
  MessageSquare,
  Clock,
  CircleDot,
} from "lucide-react";
import { dashboardStats, orders, products } from "@/lib/mock-data";

const statusColors: Record<string, string> = {
  shipped: "bg-green-100 text-green-700",
  processing: "bg-amber-100 text-amber-700",
  delivered: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
};

const tabs = [
  { label: "Overview", value: "overview" },
  { label: "Products", value: "products" },
  { label: "Orders", value: "orders" },
  { label: "Analytics", value: "analytics" },
  { label: "Messages", value: "messages" },
  { label: "Settings", value: "settings" },
];

function RevenueChart() {
  return (
    <div className="h-64 flex flex-col rounded-xl bg-gradient-to-b from-[#0b3d2e]/[0.03] to-transparent p-4">
      <div className="flex-1 relative">
        <svg
          className="w-full h-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 500 150"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0b3d2e" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0b3d2e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 120 C 50 110, 100 80, 150 90 S 200 40, 250 50 S 300 110, 350 100 S 400 30, 500 20 L 500 150 L 0 150 Z"
            fill="url(#chartGradient)"
          />
          <path
            d="M0 120 C 50 110, 100 80, 150 90 S 200 40, 250 50 S 300 110, 350 100 S 400 30, 500 20"
            stroke="#0b3d2e"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div className="flex justify-between pt-4 border-t border-[#0b3d2e]/5">
        {["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"].map((m) => (
          <span key={m} className="text-xs text-muted-foreground font-bold uppercase tracking-wider">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatsCards() {
  const items = [
    {
      icon: Banknote,
      label: "Total Revenue",
      value: `$${dashboardStats.totalRevenue.toLocaleString()}`,
      growth: `+${dashboardStats.revenueGrowth}%`,
      positive: true,
    },
    {
      icon: ShoppingBag,
      label: "Active Orders",
      value: dashboardStats.activeOrders.toLocaleString(),
      growth: `+${dashboardStats.ordersGrowth}%`,
      positive: true,
    },
    {
      icon: Users,
      label: "Total Customers",
      value: dashboardStats.totalCustomers.toLocaleString(),
      growth: `+${dashboardStats.customersGrowth}%`,
      positive: true,
    },
    {
      icon: Star,
      label: "Store Rating",
      value: "Top Rated",
      growth: `${dashboardStats.storeRating}/5`,
      positive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((stat) => (
        <div
          key={stat.label}
          className="bg-card p-6 rounded-2xl border border-[#0b3d2e]/5 hover-lift transition-all duration-500"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0b3d2e]/10 to-gold/15 flex items-center justify-center text-[#0b3d2e]">
              <stat.icon className="h-6 w-6" />
            </div>
            <span
              className={`text-xs font-bold px-2 py-1 rounded-lg ${
                stat.positive ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
              }`}
            >
              {stat.growth}
            </span>
          </div>
          <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
          <h3 className="text-2xl font-bold mt-1 text-[#0b3d2e]">{stat.value}</h3>
        </div>
      ))}
    </div>
  );
}

function OrdersTable() {
  return (
    <div className="bg-card rounded-2xl border border-[#0b3d2e]/5 overflow-hidden">
      <div className="px-6 lg:px-8 py-6 border-b border-[#0b3d2e]/5 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#0b3d2e]">Recent Orders</h3>
        <button className="text-[#0b3d2e] text-sm font-bold hover:underline">View All History</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#0b3d2e]/5 text-muted-foreground text-[10px] uppercase font-bold tracking-widest">
            <tr>
              <th className="px-6 lg:px-8 py-4">Order ID</th>
              <th className="px-6 lg:px-8 py-4">Customer</th>
              <th className="px-6 lg:px-8 py-4">Product</th>
              <th className="px-6 lg:px-8 py-4">Date</th>
              <th className="px-6 lg:px-8 py-4">Amount</th>
              <th className="px-6 lg:px-8 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-[#0b3d2e]/5 transition-colors">
                <td className="px-6 lg:px-8 py-5 font-medium text-[#0b3d2e]">#{order.id}</td>
                <td className="px-6 lg:px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0b3d2e]/10 flex items-center justify-center text-[10px] font-bold text-[#0b3d2e]">
                      {order.customerInitials}
                    </div>
                    {order.customer}
                  </div>
                </td>
                <td className="px-6 lg:px-8 py-5 text-muted-foreground">{order.product}</td>
                <td className="px-6 lg:px-8 py-5 text-muted-foreground">{order.date}</td>
                <td className="px-6 lg:px-8 py-5 font-bold text-[#0b3d2e]">${order.amount.toFixed(2)}</td>
                <td className="px-6 lg:px-8 py-5">
                  <div className="flex justify-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold capitalize ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductsGrid() {
  return (
    <div className="bg-card rounded-2xl border border-[#0b3d2e]/5 overflow-hidden">
      <div className="px-6 lg:px-8 py-6 border-b border-[#0b3d2e]/5 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#0b3d2e]">Your Products</h3>
        <Button className="h-10 rounded-xl bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white">Add New Product</Button>
      </div>
      <div className="p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((product) => (
          <div key={product.id} className="rounded-2xl border border-[#0b3d2e]/10 p-4 bg-background">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-xl bg-background overflow-hidden shrink-0 relative">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#0b3d2e] truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.category.replace("-", " ")}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="text-muted-foreground">Price</span>
              <span className="font-bold text-[#0b3d2e]">${product.price}</span>
            </div>
            <div className="flex items-center justify-between text-xs mb-4">
              <span className="text-muted-foreground">Rating</span>
              <span className="font-semibold inline-flex items-center gap-1 text-gold">
                <Star className="h-3.5 w-3.5 fill-current" />
                {product.rating}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="h-9 rounded-lg border-[#0b3d2e]/20 text-[#0b3d2e] flex-1">Edit</Button>
              <Button variant="ghost" className="h-9 rounded-lg bg-[#0b3d2e]/5 text-[#0b3d2e] flex-1">View</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-card p-7 lg:p-8 rounded-2xl border border-[#0b3d2e]/5">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-lg font-bold text-[#0b3d2e]">Revenue Growth</h3>
            <p className="text-sm text-muted-foreground">Overview of your monthly earnings</p>
          </div>
          <select className="bg-[#0b3d2e]/5 border border-[#0b3d2e]/10 text-xs font-bold rounded-lg focus:ring-0 px-3 py-2 text-[#0b3d2e]">
            <option>Last 6 Months</option>
            <option>Yearly</option>
          </select>
        </div>
        <RevenueChart />
      </div>
      <div className="bg-card p-7 lg:p-8 rounded-2xl border border-[#0b3d2e]/5">
        <h3 className="text-lg font-bold text-[#0b3d2e] mb-5">Performance</h3>
        <div className="space-y-4 text-sm">
          <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
            <span className="text-muted-foreground">Conversion Rate</span>
            <span className="font-bold text-[#0b3d2e]">4.8%</span>
          </div>
          <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
            <span className="text-muted-foreground">Avg Order Value</span>
            <span className="font-bold text-[#0b3d2e]">$185</span>
          </div>
          <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
            <span className="text-muted-foreground">Returning Buyers</span>
            <span className="font-bold text-[#0b3d2e]">38%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessagesPanel() {
  return (
    <div className="bg-card rounded-2xl border border-[#0b3d2e]/5 overflow-hidden">
      <div className="px-6 lg:px-8 py-6 border-b border-[#0b3d2e]/5 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#0b3d2e]">Messages</h3>
        <Button variant="outline" className="h-10 rounded-xl border-[#0b3d2e]/20 text-[#0b3d2e]">Mark all as read</Button>
      </div>
      <div className="p-6 lg:p-8 space-y-4">
        {orders.slice(0, 4).map((order, index) => (
          <div key={order.id} className="rounded-xl border border-[#0b3d2e]/10 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#0b3d2e] truncate">{order.customer}</p>
                <span className="text-[10px] text-muted-foreground inline-flex items-center gap-1 shrink-0">
                  <Clock className="h-3 w-3" />
                  {index + 1}h ago
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Question about order #{order.id} — {order.product}</p>
            </div>
            <CircleDot className="h-3.5 w-3.5 text-[#0b3d2e] mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsPanel() {
  return (
    <div className="bg-card rounded-2xl border border-[#0b3d2e]/5 p-7 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center">
          <Settings className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-[#0b3d2e]">Store Settings</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
          <span className="text-muted-foreground">Store visibility</span>
          <Badge className="bg-green-100 text-green-700 border-none">Public</Badge>
        </div>
        <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
          <span className="text-muted-foreground">Payment setup</span>
          <Badge className="bg-green-100 text-green-700 border-none">Configured</Badge>
        </div>
        <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
          <span className="text-muted-foreground">Shipping profile</span>
          <Badge className="bg-amber-100 text-amber-700 border-none">Review needed</Badge>
        </div>
        <div className="rounded-xl bg-[#0b3d2e]/5 p-4 flex items-center justify-between">
          <span className="text-muted-foreground">Support email</span>
          <Badge className="bg-[#0b3d2e]/10 text-[#0b3d2e] border-none">Connected</Badge>
        </div>
      </div>
    </div>
  );
}

export default async function SellerDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab = tab ?? "overview";
  const topProducts = products.slice(0, 4);

  return (
    <div className="space-y-8 lg:space-y-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold block mb-2">
            Seller Overview
          </span>
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#0b3d2e]">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-2">Manage products, orders, analytics, and customer messages.</p>
        </div>
        <Button className="bg-gradient-to-r from-[#0b3d2e] to-[#2d6a4f] text-white rounded-xl font-semibold gap-2 h-11 px-5 w-fit">
          Download Report
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <Link key={item.value} href={item.value === "overview" ? "/seller/dashboard" : `/seller/dashboard?tab=${item.value}`}>
            <Badge
              className={`cursor-pointer border-none rounded-lg px-3 py-1.5 text-xs font-semibold ${
                activeTab === item.value ? "bg-[#0b3d2e] text-white" : "bg-[#0b3d2e]/5 text-[#0b3d2e]"
              }`}
            >
              {item.label}
            </Badge>
          </Link>
        ))}
      </div>

      {activeTab === "overview" && (
        <>
          <StatsCards />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-card p-7 lg:p-8 rounded-2xl border border-[#0b3d2e]/5">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-lg font-bold text-[#0b3d2e]">Revenue Growth</h3>
                  <p className="text-sm text-muted-foreground">Overview of your monthly earnings</p>
                </div>
                <select className="bg-[#0b3d2e]/5 border border-[#0b3d2e]/10 text-xs font-bold rounded-lg focus:ring-0 px-3 py-2 text-[#0b3d2e]">
                  <option>Last 6 Months</option>
                  <option>Yearly</option>
                </select>
              </div>
              <RevenueChart />
            </div>

            <div className="bg-card p-7 lg:p-8 rounded-2xl border border-[#0b3d2e]/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-[#0b3d2e]">Top Selling</h3>
                <Package className="h-4 w-4 text-gold" />
              </div>
              <div className="space-y-6">
                {topProducts.map((product) => (
                  <div key={product.id} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-background overflow-hidden shrink-0 relative">
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate text-[#0b3d2e]">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.reviewCount} Sales</p>
                    </div>
                    <p className="text-sm font-bold text-[#0b3d2e]">${product.price}</p>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-8 text-[#0b3d2e] bg-[#0b3d2e]/5 hover:bg-[#0b3d2e]/10 rounded-xl">
                View All Products
              </Button>
            </div>
          </div>

          <OrdersTable />
        </>
      )}

      {activeTab === "products" && <ProductsGrid />}
      {activeTab === "orders" && <OrdersTable />}
      {activeTab === "analytics" && <AnalyticsPanel />}
      {activeTab === "messages" && <MessagesPanel />}
      {activeTab === "settings" && <SettingsPanel />}

      {!tabs.some((item) => item.value === activeTab) && (
        <div className="bg-card rounded-2xl border border-[#0b3d2e]/10 p-10 text-center">
          <Mail className="h-6 w-6 text-gold mx-auto mb-3" />
          <p className="font-semibold text-[#0b3d2e]">Unknown tab</p>
          <p className="text-sm text-muted-foreground mb-5">Select a dashboard tab from the sidebar.</p>
          <Link href="/seller/dashboard">
            <Button className="bg-[#0b3d2e] text-white rounded-xl">Go to Overview</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
