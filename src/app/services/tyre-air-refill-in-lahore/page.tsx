import type { Metadata } from "next";
import Link from "next/link";
import { Wind, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/tyre-air-refill-in-lahore`;

export const metadata: Metadata = {
  title: { absolute: "Tyre Air Refill in Lahore | Rs. 1,500 Flat | 24/7" },
  description:
    "Slow tyre leak in Lahore? 24/7 mobile air refill with compressor and pressure gauge. Rs. 1,500 flat. Call 0326 9751717.",
  alternates: { canonical: "/services/tyre-air-refill-in-lahore" },
  openGraph: {
    title: "Tyre Air Refill in Lahore | Rs. 1,500 Flat | 24/7",
    description:
      "Slow tyre leak in Lahore? 24/7 mobile air refill with compressor and pressure gauge. Rs. 1,500 flat. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80", alt: "Tyre air refill service in Lahore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyre Air Refill in Lahore | Rs. 1,500 Flat | 24/7",
    description:
      "Slow tyre leak in Lahore? 24/7 mobile air refill with compressor and pressure gauge. Rs. 1,500 flat. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=1200&q=80"],
  },
};

const areas = [
  "Johar Town",
  "Gulberg",
  "DHA",
  "Model Town",
  "Garden Town",
  "Ferozepur Road",
  "Ring Road",
];

const faqItems = [
  {
    q: "How much does tyre air refill cost in Lahore?",
    a: "Rs. 1,500 flat for all four tyres. We confirm the price on the call before dispatch.",
  },
  {
    q: "How long until you reach me?",
    a: "Around 30 minutes across Lahore.",
  },
  {
    q: "Does heat affect tyre pressure?",
    a: "Yes. In summer, pressure can rise and fall more than usual. Check your tyres at least once a month, and always before a long drive.",
  },
  {
    q: "What if one tyre has a slow leak?",
    a: "We inflate it and check the other three. If the tyre won\u0027t hold air, we can change it on the spot. Tyre change is Rs. 2,500 flat.",
  },
  {
    q: "What should I tell you when I call?",
    a: "Where you are, which tyre looks low, and your vehicle make. That is enough.",
  },
];

const otherCities = [
  { city: "Islamabad", href: "/services/tyre-air-refill-in-islamabad" },
  { city: "Rawalpindi", href: "/services/tyre-air-refill-in-rawalpindi" },
  { city: "Murree", href: "/services/tyre-air-refill-in-murree" },
];

export default function TyreAirRefillLahorePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Tyre Air Refill in Lahore",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 tyre air refill across Lahore. Rs. 1,500 flat.",
      },
      {
        "@type": "Service",
        name: "Tyre Air Refill in Lahore",
        description:
          "24/7 mobile tyre air refill across Lahore. Compressor with pressure gauge. Rs. 1,500 flat for all four tyres.",
        serviceType: "Tyre Air Refill",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Lahore" },
        url: PAGE_URL,
        offers: {
          "@type": "Offer",
          price: 1500,
          priceCurrency: "PKR",
          description: "Rs. 1,500 flat for all four tyres.",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
          { "@type": "ListItem", position: 3, name: "Tyre Air Refill", item: `${BASE_URL}/services/tyre-air-refill` },
          { "@type": "ListItem", position: 4, name: "Tyre Air Refill in Lahore", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative bg-gray-900 text-white py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=800&q=80')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-red-400 text-sm font-semibold mb-4">
            <Link href="/services" className="hover:text-red-300 transition-colors">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services/tyre-air-refill" className="hover:text-red-300 transition-colors">Tyre Air Refill</Link>
            <ChevronRight className="h-4 w-4" />
            <span>Lahore</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Wind className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Tyre Air Refill in Lahore
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-600/90 text-white text-sm font-bold px-4 py-1.5 rounded-full">
              Rs. 1,500 flat
            </span>
            <span className="text-gray-400 text-sm">
              We confirm the price on the call before dispatch.
            </span>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mb-8">
            Summer afternoon in a Johar Town shopping plaza car park. You come back to find the front-left tyre visibly low. The heat has made it worse. Call 0326 9751717. We come to you with a compressor and pressure gauge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+923269751717"
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors"
            >
              <Phone className="h-5 w-5" /> Call Now: 0326 9751717
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors"
            >
              Get Help Now
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Summer Heat and Far-Off Petrol Pumps
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Lahore&apos;s summer heat makes tyre pressure drop faster. A tyre that was fine in the morning can be visibly low by afternoon. Shopping plazas in Johar Town, Gulberg and Model Town are far from any petrol pump with a working air machine.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We bring a compressor and pressure gauge to your car, wherever it is parked. If the tyre has a hole or won&apos;t hold air, tell us on the call and we&apos;ll sort the next step.
              </p>
              <ul className="space-y-3">
                {[
                  "Compressor with pressure gauge for accurate inflation",
                  "All four tyres checked and set to your car's recommended PSI",
                  "Rs. 1,500 flat. No hidden charges",
                  "ETA and the driver's name when you call",
                  "Available 24 hours, 7 days a week",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-72 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1764015805414-df7de89d405b?w=800&q=80"
                alt="Tyre air refill with compressor and pressure gauge in Lahore"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-12 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Clock, label: "Around 30 Min", sub: "Across Lahore" },
              { icon: Shield, label: "Rs. 1,500 Flat", sub: "All four tyres" },
              { icon: Phone, label: "24/7 Dispatch", sub: "Nights, weekends, holidays" },
            ].map((item) => {
              const I = item.icon;
              return (
                <div key={item.label}>
                  <I className="h-8 w-8 mx-auto mb-2 text-red-200" />
                  <div className="font-bold text-lg">{item.label}</div>
                  <div className="text-red-200 text-sm">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 text-center">
            Areas We Cover for Tyre Air Refill in Lahore
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Residential areas, commercial zones and main roads across Lahore.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {areas.map((area) => (
              <div key={area} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4">
                <MapPin className="h-5 w-5 text-red-600 shrink-0" />
                <span className="text-gray-700 text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Call */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
            When to Call for Tyre Air Refill in Lahore
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Dashboard Warning on Ferozepur Road in Rush Hour",
                desc: "The low pressure light comes on while you\u0027re stuck in traffic. You can\u0027t stop safely here. Pull over at the next safe spot and call us.",
              },
              {
                title: "Tyres Need Checking Before an Eid Trip from DHA",
                desc: "You are loading the car for a long drive. The tyres haven\u0027t been checked in a month. We come to your house and set all four to the correct PSI.",
              },
            ].map((s, i) => (
              <div key={s.title} className="flex gap-5 items-start">
                <div className="bg-red-600 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{s.title}</div>
                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
            How It Works
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "1. Call 0326 9751717",
                desc: "Tell us where you are and which tyre looks low. We give you an ETA and the driver\u0027s name.",
              },
              {
                step: "2. We Check and Inflate",
                desc: "The technician checks all four tyres with a pressure gauge and inflates them to your car\u0027s recommended PSI.",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-5 items-start">
                <div className="bg-red-600 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {s.step.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{s.step.slice(3)}</div>
                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Tyre Air Refill Price in Lahore
          </h2>
          <p className="text-gray-600 mb-2">
            Tyre air refill in Lahore: <strong>Rs. 1,500 flat</strong> for all four tyres. We confirm the price on the call before dispatch.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            No extra charge for nights or weekends. Payment by cash, JazzCash, EasyPaisa or bank transfer.
          </p>
          <Link
            href="/pricing"
            className="text-red-600 font-semibold hover:underline text-sm"
          >
            View full pricing &rarr;
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
            Lahore Tyre Air Refill FAQs
          </h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.q} className="bg-white rounded-xl p-5 border border-gray-200">
                <div className="font-semibold text-gray-900 mb-2">{item.q}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Cities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 text-center">
            Tyre Air Refill in Other Cities
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            We also provide 24/7 tyre air refill in these cities.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherCities.map((c) => (
              <Link
                key={c.city}
                href={c.href}
                className="group bg-gray-50 border border-gray-200 hover:border-red-500 rounded-xl p-5 transition-all hover:shadow-lg text-center"
              >
                <div className="bg-red-50 group-hover:bg-red-100 w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto transition-colors">
                  <MapPin className="h-5 w-5 text-red-600" />
                </div>
                <div className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                  Tyre Air Refill in {c.city}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Related Pages</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Tyre Air Refill (All Cities)", href: "/services/tyre-air-refill" },
              { label: "Lahore Area Page", href: "/areas/roadside-recovery-service-in-lahore" },
              { label: "Jump Start in Lahore", href: "/services/jumpstart-in-lahore" },
              { label: "Tyre Change in Lahore", href: "/services/tyre-change-in-lahore" },
              { label: "Fuel Delivery in Lahore", href: "/services/fuel-delivery-in-lahore" },
              { label: "Car Lockout in Lahore", href: "/services/car-lockout-in-lahore" },
              { label: "Winch-Out in Lahore", href: "/services/winch-out-in-lahore" },
              { label: "Car Recovery in Lahore", href: "/services/car-recovery-and-towing-in-lahore" },
              { label: "Pricing", href: "/pricing" },
              { label: "Contact", href: "/contact" },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-white border border-gray-200 hover:border-red-400 text-gray-700 hover:text-red-600 text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
              >
                {s.label} <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Low Tyre Pressure in Lahore?</h2>
          <p className="text-gray-400 mb-8">
            One call and we come to you. 24/7 across Lahore.
          </p>
          <a
            href="tel:+923269751717"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors"
          >
            <Phone className="h-5 w-5" /> Call Now: 0326 9751717
          </a>
        </div>
      </section>
    </>
  );
}
