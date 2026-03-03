// Mock data for Tilet - Ethiopian Traditional Clothing Marketplace

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  shortDescription: string;
  category: string;
  region: string;
  seller: Seller;
  images: string[];
  rating: number;
  reviewCount: number;
  sizes: string[];
  material: string;
  craftTime: string;
  inStock: boolean;
  isNew: boolean;
  isFeatured: boolean;
  tags: string[];
}

export interface Seller {
  id: string;
  name: string;
  shopName: string;
  avatar: string;
  rating: number;
  totalSales: number;
  location: string;
  verified: boolean;
  joinedDate: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}

export interface Order {
  id: string;
  customer: string;
  customerInitials: string;
  product: string;
  date: string;
  amount: number;
  status: "shipped" | "processing" | "delivered" | "cancelled";
}

// Categories
export const categories: Category[] = [
  {
    id: "1",
    name: "Habesha Kemis",
    slug: "habesha-kemis",
    description: "Traditional Ethiopian women's dress with intricate embroidery",
    image: "https://i.pinimg.com/1200x/91/e2/d5/91e2d52dc929acc3c4d36233561f8abf.jpg",
    productCount: 45,
  },
  {
    id: "2",
    name: "Tilfi Dresses",
    slug: "tilfi-dresses",
    description: "Hand-embroidered dresses with silk and gold thread patterns",
    image: "https://i.pinimg.com/736x/c0/2f/ac/c02facc57f460f27010cf33ecfbf2e7a.jpg",
    productCount: 32,
  },
  {
    id: "3",
    name: "Gabi",
    slug: "gabi",
    description: "Thick cotton blanket-like wraps for warmth and ceremony",
    image: "https://i.pinimg.com/736x/af/c7/7c/afc77cde7094185591fc3537aad1d61a.jpg",
    productCount: 28,
  },
  {
    id: "4",
    name: "Netela",
    slug: "netela",
    description: "Lightweight cotton scarves with colorful woven borders",
    image: "https://www.betesamuel.com/cdn/shop/files/3_02eb60e6-8a59-4e45-a2ae-ba464f6ee14d.png?v=1728304032",
    productCount: 56,
  },
  {
    id: "5",
    name: "Wedding Collection",
    slug: "wedding",
    description: "Grand traditional Ethiopian wedding outfits for bride and groom",
    image: "https://i.pinimg.com/1200x/a2/4a/c1/a24ac1529f008eca2924224569b86302.jpg",
    productCount: 18,
  },
];

// Sellers
export const sellers: Seller[] = [
  {
    id: "s1",
    name: "Mesfin Tadesse",
    shopName: "Mesfin Artisans",
    avatar: "https://i.pinimg.com/736x/a2/10/e3/a210e3d9cca646d20361a63e4be03047.jpg",
    rating: 4.9,
    totalSales: 1240,
    location: "Shiro Meda, Addis Ababa",
    verified: true,
    joinedDate: "2023-01-15",
    description: "Fourth-generation master weaver specializing in royal Tilfi patterns.",
  },
  {
    id: "s2",
    name: "Selam Worku",
    shopName: "Selam Weavers",
    avatar: "https://i.pinimg.com/736x/39/0f/5a/390f5aeb7d561e261631f3840646336c.jpg",
    rating: 4.8,
    totalSales: 856,
    location: "Shiro Meda, Addis Ababa",
    verified: true,
    joinedDate: "2023-03-20",
    description: "Expert in lightweight Netela and modern fusion designs.",
  },
  {
    id: "s3",
    name: "Dawit Haile",
    shopName: "Addis Heritage",
    avatar: "https://i.pinimg.com/1200x/49/be/0c/49be0ce2a9ef3b9e46b38be82ab8d39d.jpg",
    rating: 4.7,
    totalSales: 632,
    location: "Shiro Meda, Addis Ababa",
    verified: true,
    joinedDate: "2023-06-10",
    description: "Creating modern Ethiopian menswear with traditional embroidery.",
  },
  {
    id: "s4",
    name: "Hanna Bekele",
    shopName: "Shiro Meda Direct",
    avatar: "https://i.pinimg.com/736x/a1/f6/47/a1f6472ca7192dd9b3a2a25a1aa524ec.jpg",
    rating: 5.0,
    totalSales: 2100,
    location: "Shiro Meda, Addis Ababa",
    verified: true,
    joinedDate: "2022-11-01",
    description: "Premium silk and cotton Habesha Kemis straight from the loom.",
  },
];

// Products
export const products: Product[] = [
  {
    id: "p1",
    name: "Royal Gold Tilfi Dress",
    price: 285,
    originalPrice: 350,
    description:
      "This masterpiece is more than a dress; it is a canvas of Ethiopian history. Hand-spun from the finest 100% Ethiopian cotton (Shemma), this 'Zuria' features the 'Tilf' embroidery—a complex geometric pattern traditionally reserved for royal families and spiritual celebrations. Every thread was woven on a traditional pit loom by master weavers in Addis Ababa, taking over 45 days to complete.",
    shortDescription: "Hand-woven Tilfi dress with gold thread embroidery",
    category: "tilfi-dresses",
    region: "Amhara",
    seller: sellers[0],
    images: [
      "https://i.pinimg.com/1200x/da/67/cd/da67cd72b61f717f079e05df912e4a2b.jpg",
      "https://i.pinimg.com/1200x/11/ee/69/11ee690fcf86048f6cc12ab6fc7b6e14.jpg",
      "https://i.pinimg.com/1200x/ed/87/91/ed87910833fbd48e74430dbf4e0f8e76.jpg",
    ],
    rating: 4.5,
    reviewCount: 48,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "100% Hand-spun Cotton with Gold Thread",
    craftTime: "45 days",
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["premium", "handwoven", "gold-thread"],
  },
  {
    id: "p2",
    name: "Deluxe Cotton Netela",
    price: 65,
    description:
      "A lightweight, breathable Netela perfect for everyday wear or special occasions. Features traditional geometric border patterns woven with colorful thread. Hand-woven on a pit loom in Shiro Meda by experienced artisans.",
    shortDescription: "Light cotton scarf with colorful woven borders",
    category: "netela",
    region: "Amhara",
    seller: sellers[1],
    images: [
      "https://i.pinimg.com/474x/58/9d/78/589d78d3496fb62df54e19caff47cc49.jpg",
      "https://i.pinimg.com/1200x/d6/1b/a4/d61ba44787b19e6d4ece38c726d2395f.jpg",
    
    ],
    rating: 4.0,
    reviewCount: 124,
    sizes: ["One Size"],
    material: "100% Ethiopian Cotton",
    craftTime: "7 days",
    inStock: true,
    isNew: false,
    isFeatured: true,
    tags: ["everyday", "lightweight", "colorful"],
  },
  {
    id: "p3",
    name: "Embroidered Men's Shirt",
    price: 120,
    description:
      "A sophisticated men's shirt blending traditional Ethiopian cross-stitch embroidery with a modern tailored cut. Made from premium cotton with hand-stitched collar and cuff details inspired by ancient Aksumite patterns.",
    shortDescription: "Modern Ethiopian men's shirt with cross-stitch embroidery",
    category: "habesha-kemis",
    region: "Tigray",
    seller: sellers[2],
    images: [
      "https://i.pinimg.com/736x/5c/0e/15/5c0e15f841e1b931f002cfd8ee9abd49.jpg",
      "https://i.pinimg.com/736x/40/c1/28/40c128a64313b567ac4cde0b42f6c563.jpg",
    ],
    rating: 5.0,
    reviewCount: 32,
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "Premium Cotton",
    craftTime: "14 days",
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["menswear", "modern", "embroidered"],
  },
  {
    id: "p4",
    name: "Pure Silk White Kemis",
    price: 420,
    originalPrice: 550,
    description:
      "The epitome of Ethiopian elegance. This pure silk Habesha Kemis features the most intricate Tilfi embroidery, with patterns that represent unity and prosperity. Each piece is a unique work of art that takes our master weavers over 60 days to complete.",
    shortDescription: "Luxury pure silk Habesha Kemis with intricate Tilfi",
    category: "habesha-kemis",
    region: "Amhara",
    seller: sellers[3],
    images: [
      "https://i.pinimg.com/736x/b5/3b/69/b53b69a016dcf03abcf31e970e2868b1.jpg",
      "https://i.pinimg.com/1200x/3d/3b/76/3d3b7614d00d1a75db34033365477608.jpg",
      "https://i.pinimg.com/736x/de/cc/53/decc5336d178f7c1efbb46c2b7aefdd2.jpg",
    ],
    rating: 5.0,
    reviewCount: 15,
    sizes: ["XS", "S", "M", "L"],
    material: "100% Pure Silk",
    craftTime: "60 days",
    inStock: true,
    isNew: false,
    isFeatured: true,
    tags: ["luxury", "silk", "premium", "wedding"],
  },
  {
    id: "p5",
    name: "Traditional Gabi Wrap",
    price: 95,
    description:
      "A thick, warm Gabi wrap perfect for cooler evenings and traditional ceremonies. Hand-woven from dense Ethiopian cotton with subtle striped patterns. This versatile piece serves as both a blanket and a ceremonial wrap.",
    shortDescription: "Thick cotton Gabi wrap for warmth and ceremony",
    category: "gabi",
    region: "Amhara",
    seller: sellers[0],
    images: [
      "https://i.pinimg.com/1200x/e9/19/cc/e919cc94ffdc621fd5d0bef30e1f7143.jpg",
      "https://i.pinimg.com/736x/e9/11/12/e91112049f1bb706318eb54c2ded743a.jpg",
    ],
    rating: 4.3,
    reviewCount: 67,
    sizes: ["One Size"],
    material: "Heavy Ethiopian Cotton",
    craftTime: "10 days",
    inStock: true,
    isNew: false,
    isFeatured: false,
    tags: ["warm", "ceremony", "traditional"],
  },
  {
    id: "p6",
    name: "Bridal Habesha Kemis Set",
    price: 850,
    originalPrice: 1100,
    description:
      "A complete bridal set including the Habesha Kemis, matching Netela, and coordinating accessories. Adorned with the finest gold and silver thread embroidery. This set represents the pinnacle of Ethiopian bridal fashion.",
    shortDescription: "Complete bridal set with gold and silver embroidery",
    category: "wedding",
    region: "Amhara",
    seller: sellers[3],
    images: [
      "https://i.pinimg.com/1200x/fe/ea/b3/feeab3be445973ce943fd2b9aac38e32.jpg",
      "https://i.pinimg.com/1200x/6a/8f/ba/6a8fba9d12b6a5c737d768838608d847.jpg",
    ],
    rating: 4.9,
    reviewCount: 23,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Silk Blend with Gold & Silver Thread",
    craftTime: "90 days",
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["bridal", "luxury", "complete-set", "gold"],
  },
  {
    id: "p7",
    name: "Colorful Festival Netela",
    price: 45,
    description:
      "A vibrant Netela designed for festivals and celebrations. Features multi-colored border embroidery representing the diverse cultures of Ethiopia. Lightweight and easy to drape.",
    shortDescription: "Vibrant festival Netela with multicolor embroidery",
    category: "netela",
    region: "Oromo",
    seller: sellers[1],
    images: [
      "https://i.pinimg.com/1200x/fa/e8/99/fae899f984a0d3b668dbd205558e1378.jpg",
      "https://i.pinimg.com/736x/b8/b2/62/b8b2620ec5ef4693084ea1bc1acc2e1c.jpg",
      "https://i.pinimg.com/736x/b4/2e/7c/b42e7c3f6a9b4ccbfd539a46085afbe5.jpg",
    ],
    rating: 4.2,
    reviewCount: 89,
    sizes: ["One Size"],
    material: "Cotton Blend",
    craftTime: "5 days",
    inStock: true,
    isNew: false,
    isFeatured: false,
    tags: ["festival", "colorful", "affordable"],
  },
  {
    id: "p8",
    name: "Modern Fusion Kemis",
    price: 195,
    description:
      "A contemporary take on the classic Habesha Kemis, blending traditional embroidery techniques with modern silhouettes. Perfect for the diaspora or anyone who wants to wear Ethiopian heritage in a modern context.",
    shortDescription: "Contemporary Ethiopian dress with traditional embroidery",
    category: "habesha-kemis",
    region: "Addis Ababa",
    seller: sellers[2],
    images: [
      "https://i.pinimg.com/736x/12/e1/df/12e1df326248fdf0af7a06b61060cef6.jpg",
      "https://i.pinimg.com/736x/e7/2b/d2/e72bd21dc2c8319ddcaa9234e7e393ee.jpg",
    ],
    rating: 4.6,
    reviewCount: 56,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Premium Cotton Blend",
    craftTime: "21 days",
    inStock: true,
    isNew: true,
    isFeatured: false,
    tags: ["modern", "fusion", "diaspora"],
  },
];

// Reviews
export const reviews: Review[] = [
  {
    id: "r1",
    productId: "p1",
    author: "Selamawit K.",
    rating: 5,
    title: "Truly a Work of Art",
    content:
      "I wore this for my traditional engagement ceremony and I felt like royalty. The quality of the hand-weaving is unlike anything I've seen in modern retail.",
    date: "2025-12-15",
    verified: true,
  },
  {
    id: "r2",
    productId: "p1",
    author: "Lydia M.",
    rating: 5,
    title: "Heritage Preservation",
    content:
      "I appreciate the transparency about the artisans. The dress is breathable, elegant, and the gold embroidery is stunning in person.",
    date: "2025-11-28",
    verified: true,
  },
  {
    id: "r3",
    productId: "p1",
    author: "Hannah J.",
    rating: 5,
    title: "Perfect Fit",
    content:
      "The sizing guide was spot on. I was worried about ordering online but it arrived beautifully packaged and ahead of schedule.",
    date: "2025-11-10",
    verified: true,
  },
  {
    id: "r4",
    productId: "p4",
    author: "Tigist A.",
    rating: 5,
    title: "Museum Quality",
    content: "This is not just a dress, it's a piece of history. The silk quality is exceptional and the Tilfi work is impeccable.",
    date: "2025-10-20",
    verified: true,
  },
  {
    id: "r5",
    productId: "p2",
    author: "Sarah W.",
    rating: 4,
    title: "Beautiful and Lightweight",
    content: "Perfect for everyday use. The colors are vibrant and the fabric feels wonderful against the skin.",
    date: "2025-12-01",
    verified: true,
  },
];

// Cart items (mock)
export const cartItems: CartItem[] = [
  {
    product: products[0],
    quantity: 1,
    size: "M",
  },
  {
    product: products[1],
    quantity: 2,
    size: "One Size",
  },
];

// Orders (mock for seller dashboard)
export const orders: Order[] = [
  {
    id: "ORD-7721",
    customer: "Meron Tadesse",
    customerInitials: "MT",
    product: "Royal Gold Tilfi Dress (Size M)",
    date: "Feb 28, 2026",
    amount: 285,
    status: "shipped",
  },
  {
    id: "ORD-7720",
    customer: "Abiy Solomon",
    customerInitials: "AS",
    product: "Pure Silk White Kemis",
    date: "Feb 27, 2026",
    amount: 420,
    status: "processing",
  },
  {
    id: "ORD-7719",
    customer: "Hiwot Gebremariam",
    customerInitials: "HG",
    product: "Deluxe Cotton Netela x2",
    date: "Feb 27, 2026",
    amount: 130,
    status: "delivered",
  },
  {
    id: "ORD-7718",
    customer: "Daniel Kebede",
    customerInitials: "DK",
    product: "Embroidered Men's Shirt",
    date: "Feb 26, 2026",
    amount: 120,
    status: "delivered",
  },
  {
    id: "ORD-7717",
    customer: "Ruth Hailu",
    customerInitials: "RH",
    product: "Traditional Gabi Wrap",
    date: "Feb 25, 2026",
    amount: 95,
    status: "cancelled",
  },
];

// Dashboard stats
export const dashboardStats = {
  totalRevenue: 45280,
  revenueGrowth: 12.5,
  activeOrders: 1240,
  ordersGrowth: 8.2,
  totalCustomers: 856,
  customersGrowth: 5.1,
  storeRating: 4.9,
};
