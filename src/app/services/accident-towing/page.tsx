import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: { absolute: "24/7 Accident Towing & Recovery in Islamabad, Rawalpindi, Lahore & Murree" },
  description:
    "Emergency accident recovery & towing in Islamabad, Rawalpindi, Lahore & Murree. Around 30 minutes, flatbed & wheel-lift available. Call 0326 9751717 anytime.",
  alternates: { canonical: "/services/accident-towing" },
  openGraph: {
    title: "24/7 Accident Towing & Recovery in Islamabad, Rawalpindi, Lahore & Murree",
    description:
      "Emergency accident recovery & towing in Islamabad, Rawalpindi, Lahore & Murree. Around 30 minutes, flatbed & wheel-lift available. Call 0326 9751717 anytime.",
    url: "https://roadrecoveryservice.com/services/accident-towing",
    images: [{ url: "https://images.unsplash.com/photo-1730514784243-f0e7f09c9f50?w=1200&q=80", alt: "Emergency accident recovery crew securing a damaged vehicle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Accident Towing & Recovery in Islamabad, Rawalpindi, Lahore & Murree",
    description:
      "Emergency accident recovery & towing in Islamabad, Rawalpindi, Lahore & Murree. Around 30 minutes, flatbed & wheel-lift available. Call 0326 9751717 anytime.",
    images: ["https://images.unsplash.com/photo-1730514784243-f0e7f09c9f50?w=1200&q=80"],
  },
};

export default function AccidentTowingPage() {
  return (
    <ServicePage
      title="Emergency Car Recovery & Accident Towing in Islamabad, Rawalpindi, Lahore & Murree"
      shortTitle="Accident Recovery & Towing"
      slug="accident-towing"
      tagline="You've just been hit. Your hands are shaking. The other driver is arguing. Police are on the way. Your car is blocking traffic and it needs to move NOW. Call us. We handle the rest."
      description="Call 0326 9751717. We dispatch a recovery truck, load your damaged vehicle onto a flatbed or wheel-lift, and take it wherever you need: your mechanic, a body shop, or home. Tell us on the call if there is frame or wheel damage and we'll send the right truck. If you're on a motorway, call Motorway Police on 130 as well for scene safety, then call us for recovery."
      image="https://images.unsplash.com/photo-1730514784243-f0e7f09c9f50?w=800&q=80"
      imageAlt="Emergency accident recovery crew securing a damaged vehicle for towing"
      icon={AlertTriangle}
      features={[
        "Around 30 minutes to your location",
        "Safe removal from collision scenes",
        "We take the car where you choose",
        "Transport to your preferred body shop or storage facility",
        "Flatbed and wheel-lift options for all vehicle types",
        "Available 24 hours, 7 days a week including holidays",
        "Driver checks the car before loading",
      ]}
      process={[
        {
          step: "Call Our Dispatch Line",
          desc: "Call 0326 9751717 anytime. A real dispatcher will answer, get your location, and confirm the details of your situation immediately.",
        },
        {
          step: "Truck Dispatched to Your Scene",
          desc: "The nearest available truck is dispatched right away. We'll give you an ETA and the driver's name so you know who to expect.",
        },
        {
          step: "Safe Scene Assessment",
          desc: "Our driver assesses the scene for safety, works alongside first responders if present, and determines the best towing method for your vehicle.",
        },
        {
          step: "Secure Vehicle Hookup",
          desc: "Your vehicle is carefully secured using the appropriate towing equipment, flatbed or wheel-lift, to prevent further damage during transport.",
        },
        {
          step: "Transport to Your Destination",
          desc: "We transport your vehicle to your chosen body shop, dealership, or storage facility. We can suggest a body shop near you if needed.",
        },
      ]}
      faqItems={[
        {
          q: "What about insurance?",
          a: "We do not work directly with insurance companies. Check with your insurer whether they cover roadside assistance or towing.",
        },
        {
          q: "Where will you take my vehicle?",
          a: "We take your vehicle wherever you direct us: your preferred body shop, a dealership, your home, or a storage facility. We'll help you decide if you're unsure.",
        },
        {
          q: "Is my vehicle safe with you after an accident?",
          a: "We load the car onto a flatbed or wheel-lift and take it where you choose. Tell us on the call if there is frame or wheel damage and we'll send the right truck.",
        },
      ]}
      price={8000}
      priceText="Base price Rs. 8,000. Final price depends on distance."
      relatedServices={[
        { title: "Flatbed Towing", href: "/services/flatbed-towing" },
        { title: "Winch Out Service", href: "/services/winch-out" },
        { title: "Lockout Help", href: "/services/lockout-help" },
        { title: "View All Services", href: "/services" },
      ]}
    />
  );
}
