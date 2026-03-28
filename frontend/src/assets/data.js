import {
  Wand2,
  Layout,
  Palette,
  Code,
  Share2,
  Layers,
  AppWindowMac,
  ShoppingCart,
  CreditCard,
  LayoutDashboardIcon,
} from "lucide-react";
import profile_img_1 from "./profile_img_1.png";
import Landing_Page from "./landing-page.png";
import E_Commerce from "./E-Commerce.jpg";
import Portfolio from "./Portfolio_1.jpg";
import mobile from "./mobile.jpg";
import dashboard from "./dashboard.jpg";
import blog from "./blog.jpg";
import codeAi from "./codeAi.jpg";

export const assets = {
  profile_img_1,
  Landing_Page,
  E_Commerce,
  Portfolio,
  mobile,
  dashboard,
  blog,
};

export const All_Features = [
  {
    id: 1,
    name: "AI-Powered Design",
    description:
      "Describe your vision and our AI generates pixel-perfect designs instantly.",
    icon: Wand2,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-purple-500/30 shadow-xl shadow-purple-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    id: 2,
    name: "Fully Responsive",
    description:
      "Designs work perfectly on mobile, tablet, and desktop automatically.",
    icon: Layout,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-blue-500/30 shadow-xl shadow-blue-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-blue-400 to-cyan-400",
  },
  {
    id: 3,
    name: "Customizable Themes",
    description:
      "Adjust colors, fonts, and styles to match your brand perfectly.",
    icon: Palette,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-orange-500/30 shadow-xl shadow-orange-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-orange-400 to-yellow-500",
  },
  {
    id: 4,
    name: "Clean Code Export",
    description:
      "Export HTML, CSS, and React code ready for production instantly.",
    icon: Code,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-emerald-500/30 shadow-xl shadow-emerald-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-green-400 to-emerald-500",
  },
  {
    id: 5,
    name: "Easy Sharing",
    description: "Share designs with team members and get real-time feedback.",
    icon: Share2,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-rose-500/30 shadow-xl shadow-rose-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-pink-400 to-rose-400",
  },
  {
    id: 6,
    name: "Unlimited Designs",
    description: "Create as many designs as you want without any limitations.",
    icon: Layers,
    color: "bg-gradient-to-br from-slate-700 to-slate-900",
    borderColor:
      "border border-slate-500/30 shadow-xl shadow-slate-500/20 transition-all duration-300",
    iconbg: "bg-gradient-to-br from-slate-500 to-slate-400",
  },
];

export const TemplatesData = [
  {
    id: 1,
    image: Landing_Page,
    name: "Landing Page",
    description: "Perfect for startups and SaaS products",
    bg: "bg-blue-600/10", // Placeholder background
    border: "border-blue-500/50",
    buttonColor: "bg-blue-500 hover:bg-blue-600 shadow-blue-500/20",
  },
  {
    id: 2,
    image: E_Commerce,
    name: "E-Commerce Store",
    description: "Boost your online sales with modern design",
    bg: "bg-pink-600/10",
    border: "border-pink-500/50",
    buttonColor: "bg-pink-500 hover:bg-pink-600 shadow-pink-500/20",
  },
  {
    id: 3,
    image: Portfolio,
    name: "Portfolio",
    description: "Showcase your work professionally",
    bg: "bg-emerald-600/10",
    border: "border-emerald-500/50",
    buttonColor: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20",
  },
  {
    id: 4,
    image: mobile,
    name: "Mobile App UI",
    description: "Design beautiful mobile applications",
    bg: "bg-blue-600/10", // Placeholder background
    border: "border-blue-500/50",
    buttonColor: "bg-blue-500 hover:bg-blue-600 shadow-blue-500/20",
  },
  {
    id: 5,
    image: dashboard,
    name: "Dashboard",
    description: "Create professional data dashboards",
    bg: "bg-pink-600/10",
    border: "border-pink-500/50",
    buttonColor: "bg-pink-500 hover:bg-pink-600 shadow-pink-500/20",
  },
  {
    id: 6,
    image: blog,
    name: "Blog Website",
    description: "Launch your blog in minutes",
    bg: "bg-emerald-600/10",
    border: "border-emerald-500/50",
    buttonColor: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20",
  },
];

export const ProcessSteps = [
  {
    id: 1,
    title: "Describe Your Vision",
    description:
      "Simply type or speak what kind of UI design you want to create.",
    numberBg:
      "bg-gradient-to-br from-purple-500 to-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)]",
  },
  {
    id: 2,
    image: codeAi,
    title: "AI Generates Design",
    description: "Our AI creates multiple design variations in seconds.",
    numberBg:
      "bg-gradient-to-br from-blue-500 to-cyan-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]",
  },
  {
    id: 3,
    title: "Export & Deploy",
    description: "Download code and deploy your design instantly.",
    numberBg:
      "bg-gradient-to-br from-emerald-500 to-teal-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]",
  },
];

export const dummyTestimonialData = [
  {
    image: assets.profile_img_1,
    name: "John Doe",
    title: "Marketing Director, TechCorp",
    content:
      "ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.",
    rating: 4,
  },
  {
    image: assets.profile_img_1,
    name: "Jane Smith",
    title: "Content Creator, TechCorp",
    content:
      "ContentAI has made our content creation process effortless. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 5,
  },
  {
    image: assets.profile_img_1,
    name: "David Lee",
    title: "Content Writer, TechCorp",
    content:
      "ContentAI has transformed our content creation process. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 4,
  },
  {
    image: assets.profile_img_1,
    name: "John Doe",
    title: "Marketing Director, TechCorp",
    content:
      "ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.",
    rating: 4,
  },
  {
    image: assets.profile_img_1,
    name: "Jane Smith",
    title: "Content Creator, TechCorp",
    content:
      "ContentAI has made our content creation process effortless. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 5,
  },
  {
    image: assets.profile_img_1,
    name: "David Lee",
    title: "Content Writer, TechCorp",
    content:
      "ContentAI has transformed our content creation process. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 4,
  },
  {
    image: assets.profile_img_1,
    name: "John Doe",
    title: "Marketing Director, TechCorp",
    content:
      "ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.",
    rating: 4,
  },
  {
    image: assets.profile_img_1,
    name: "Jane Smith",
    title: "Content Creator, TechCorp",
    content:
      "ContentAI has made our content creation process effortless. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 5,
  },
  {
    image: assets.profile_img_1,
    name: "David Lee",
    title: "Content Writer, TechCorp",
    content:
      "ContentAI has transformed our content creation process. The AI tools have helped us produce high-quality content faster than ever before.",
    rating: 4,
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for beginners",
    price: "0",
    features: [
      { text: "Up to 5 designs", included: true },
      { text: "Basic templates", included: true },
      { text: "HTML export", included: true },
      { text: "Premium support", included: false },
    ],
    buttonText: "Get Started",
    isPopular: false,
  },
  {
    name: "Pro",
    description: "For professionals",
    price: "29",
    features: [
      { text: "Unlimited designs", included: true },
      { text: "All templates", included: true },
      { text: "Code export", included: true },
      { text: "Priority support", included: true },
    ],
    buttonText: "Start Free Trial",
    isPopular: true,
  },
  {
    name: "Enterprise",
    description: "For large teams",
    price: "Custom",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Team collaboration", included: true },
      { text: "API access", included: true },
      { text: "Dedicated support", included: true },
    ],
    buttonText: "Contact Sales",
    isPopular: false,
  },
];

export const datamap = [
  {
    name: "Landing Pages",
    icon: AppWindowMac,
    num: 12,
    path: "/dashboard/landing-pages",
  },
  {
    name: "Dashboard",
    icon: LayoutDashboardIcon,
    num: 12,
    path: "/dashboard/dashboard-temp",
  },
  {
    name: "Pricing Cards",
    icon: CreditCard,
    num: 8,
    path: "/dashboard/pricing-cards",
  },
  {
    name: "E-Commerce Store",
    icon: ShoppingCart,
    num: 6,
    path: "/dashboard/ecommerce-store",
  },
];
