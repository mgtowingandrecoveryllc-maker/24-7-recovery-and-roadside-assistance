import type { MetadataRoute } from "next";
import { publishedPosts as posts } from "./blog/posts";

const BASE = "https://roadrecoveryservice.com";
const NOW = new Date();

const serviceImages: Record<string, { loc: string; title: string }[]> = {
  "/services/accident-towing": [
    { loc: "https://images.unsplash.com/photo-1730514784243-f0e7f09c9f50?w=1200&q=80", title: "Emergency accident recovery crew securing a damaged vehicle" },
  ],
  "/services/flatbed-towing": [
    { loc: "https://images.unsplash.com/photo-1686966933735-305bd8fe0a77?w=1200&q=80", title: "Flatbed tow truck loading a car for safe transport" },
  ],
  "/services/fuel-delivery": [
    { loc: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", title: "Emergency fuel delivery to a stranded vehicle" },
  ],
  "/services/jumpstart": [
    { loc: "https://images.unsplash.com/photo-1597766325363-f5576d851d6a?w=1200&q=80", title: "Technician jump-starting a car battery" },
  ],
  "/services/lockout-help": [
    { loc: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", title: "Technician using non-destructive tools to unlock a car" },
  ],
  "/services/tire-change": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre being changed at the roadside" },
  ],
  "/services/tyre-air-refill": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Portable air compressor inflating a car tyre" },
  ],
  "/services/tyre-air-refill-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre air refill service in Islamabad" },
  ],
  "/services/tyre-air-refill-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre air refill service in Rawalpindi" },
  ],
  "/services/tyre-air-refill-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre air refill service in Lahore" },
  ],
  "/services/tyre-air-refill-in-murree": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre air refill service in Murree" },
  ],
  "/services/winch-out": [
    { loc: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", title: "Recovery truck winching a stuck vehicle out of mud" },
  ],
  "/services/car-towing": [
    { loc: "https://images.unsplash.com/photo-1706130576686-d1a24ca0a8ea?w=1200&q=80", title: "Car being loaded onto a tow truck for safe transport" },
  ],
  "/services/motorway-recovery": [
    { loc: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&q=80", title: "Recovery vehicle responding to a motorway breakdown" },
  ],
  "/services/heavy-duty-recovery": [
    { loc: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80", title: "Recovery truck loading a van onto a flatbed" },
  ],
  "/services/car-recovery-and-towing-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1706130576686-d1a24ca0a8ea?w=1200&q=80", title: "Car recovery tow truck in Islamabad" },
  ],
  "/services/car-recovery-and-towing-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1706130576686-d1a24ca0a8ea?w=1200&q=80", title: "Car recovery tow truck in Rawalpindi" },
  ],
  "/services/car-recovery-and-towing-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1706130576686-d1a24ca0a8ea?w=1200&q=80", title: "Car recovery tow truck in Lahore" },
  ],
  "/services/car-recovery-and-towing-in-murree": [
    { loc: "https://images.unsplash.com/photo-1706130576686-d1a24ca0a8ea?w=1200&q=80", title: "Car recovery tow truck on mountain road near Murree" },
  ],
  "/services/tyre-change-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre change service in Islamabad" },
  ],
  "/services/tyre-change-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre change service in Rawalpindi" },
  ],
  "/services/tyre-change-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre change service in Lahore" },
  ],
  "/services/tyre-change-in-murree": [
    { loc: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", title: "Tyre change service on a mountain road near Murree" },
  ],
  "/services/fuel-delivery-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", title: "Fuel delivery service in Islamabad" },
  ],
  "/services/fuel-delivery-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", title: "Fuel delivery service in Rawalpindi" },
  ],
  "/services/fuel-delivery-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", title: "Fuel delivery service in Lahore" },
  ],
  "/services/fuel-delivery-in-murree": [
    { loc: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", title: "Fuel delivery service on a mountain road near Murree" },
  ],
  "/services/car-lockout-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", title: "Car lockout service in Islamabad" },
  ],
  "/services/car-lockout-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", title: "Car lockout service in Rawalpindi" },
  ],
  "/services/car-lockout-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", title: "Car lockout service in Lahore" },
  ],
  "/services/car-lockout-in-murree": [
    { loc: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", title: "Car lockout service in Murree" },
  ],
  "/services/winch-out-in-islamabad": [
    { loc: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", title: "Winch-out recovery service in Islamabad" },
  ],
  "/services/winch-out-in-rawalpindi": [
    { loc: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", title: "Winch-out recovery service in Rawalpindi" },
  ],
  "/services/winch-out-in-lahore": [
    { loc: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", title: "Winch-out recovery service in Lahore" },
  ],
  "/services/winch-out-in-murree": [
    { loc: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", title: "Winch-out recovery service in Murree" },
  ],
};

function xmlSafe(url: string): string {
  return url.replace(/&/g, "&amp;");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/services/accident-towing", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/flatbed-towing", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/fuel-delivery", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/jumpstart", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/lockout-help", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/tire-change", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/tyre-air-refill", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/tyre-air-refill-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-air-refill-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-air-refill-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-air-refill-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/winch-out", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/car-towing", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/motorway-recovery", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/heavy-duty-recovery", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/services/jumpstart-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/jumpstart-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/jumpstart-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/jumpstart-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-recovery-and-towing-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-recovery-and-towing-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-recovery-and-towing-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-recovery-and-towing-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-change-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-change-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-change-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/tyre-change-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/fuel-delivery-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/fuel-delivery-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/fuel-delivery-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/fuel-delivery-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-lockout-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-lockout-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-lockout-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/car-lockout-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/winch-out-in-islamabad", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/winch-out-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/winch-out-in-lahore", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services/winch-out-in-murree", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/pricing", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/about/team", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/membership", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/areas", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/areas/roadside-recovery-service-in-islamabad", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/areas/roadside-recovery-service-in-rawalpindi", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/areas/roadside-recovery-service-in-lahore", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/areas/roadside-recovery-service-in-murree", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/faq", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
    { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  const staticPages: MetadataRoute.Sitemap = staticPaths.map((page) => ({
    url: `${BASE}${page.path}`,
    lastModified: NOW,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(serviceImages[page.path] && {
      images: serviceImages[page.path].map((img) => xmlSafe(img.loc)),
    }),
  }));

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: NOW,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    images: [xmlSafe(post.image)],
  }));

  return [...staticPages, ...blogPages];
}
