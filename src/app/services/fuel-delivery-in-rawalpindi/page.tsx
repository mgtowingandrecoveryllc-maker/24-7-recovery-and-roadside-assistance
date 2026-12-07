import type { Metadata } from "next";
import Link from "next/link";
import { Fuel, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/fuel-delivery-in-rawalpindi`;

export const metadata: Metadata = {
  title: { absolute: "Petrol Delivery in Rawalpindi | Fuel Delivery From Rs. 2,000" },
  description:
    "Out of petrol in Rawalpindi? 24/7 fuel delivery to Saddar, Bahria Town, DHA, Askari and GT Road. From Rs. 2,000. Call 0326 9751717.",
  alternates: { canonical: "/services/fuel-delivery-in-rawalpindi" },
  openGraph: {
    title: "Petrol Delivery in Rawalpindi | Fuel Delivery From Rs. 2,000",
    description:
      "Out of petrol in Rawalpindi? 24/7 fuel delivery to Saddar, Bahria Town, DHA, Askari and GT Road. From Rs. 2,000. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", alt: "Fuel delivery service in Rawalpindi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petrol Delivery in Rawalpindi | Fuel Delivery From Rs. 2,000",
    description:
      "Out of petrol in Rawalpindi? 24/7 fuel delivery to Saddar, Bahria Town, DHA, Askari and GT Road. From Rs. 2,000. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80"],
  },
};

const areas = [
  "Saddar & Committee Chowk",
  "Chaklala Scheme 3",
  "Murree Road",
  "GT Road",
  "Peshawar Road & Westridge",
  "Bahria Town Phase 1 to 8",
  "DHA Rawalpindi",
  "Askari 10, 13 & 14",
  "Adiala Road & Taxila Road",
  "6th Road & Commercial Market",
];

const faqItems = [
  {
    q: "How much does fuel delivery cost in Rawalpindi?",
    a: "From Rs. 2,000 covers delivery. The fuel itself is billed separately. We confirm the full price on the call before dispatch.",
  },
  {
    q: "How long does it take you to reach me in Rawalpindi?",
    a: "Around 30 minutes. We give you an ETA and the driver's name when you call.",
  },
  {
    q: "How much fuel do you bring?",
    a: "5 to 10 litres. That is enough to reach the nearest petrol pump.",
  },
  {
    q: "Can you deliver fuel to Bahria Town and DHA?",
    a: "Yes. We cover all Bahria Town phases and DHA Rawalpindi.",
  },
  {
    q: "What if my engine won't start after refuelling?",
    a: "If the engine has run completely dry, it may need a moment to start after refuelling. Turn the key a few times. If it still won't start, tell us and we'll send recovery.",
  },
  {
    q: "Is the fuel included in the price?",
    a: "No. From Rs. 2,000 covers delivery. The petrol or diesel is billed separately, and we confirm the total on the call.",
  },
];

const otherCities = [
  { city: "Islamabad", href: "/services/fuel-delivery-in-islamabad" },
  { city: "Lahore", href: "/services/fuel-delivery-in-lahore" },
  { city: "Murree", href: "/services/fuel-delivery-in-murree" },
];

export default function FuelDeliveryRawalpindiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Petrol & Fuel Delivery in Rawalpindi",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 petrol and diesel delivery across Rawalpindi including Saddar, Bahria Town, DHA, Askari and GT Road. From Rs. 2,000.",
      },
      {
        "@type": "Service",
        name: "Fuel Delivery in Rawalpindi",
        description:
          "24/7 petrol and diesel delivery across Rawalpindi. We bring 5 to 10 litres to your location. From Rs. 2,000.",
        serviceType: "Fuel Delivery",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Rawalpindi" },
        url: PAGE_URL,
        offers: {
          "@type": "Offer",
          price: 2000,
          priceCurrency: "PKR",
          description: "From Rs. 2,000 covers delivery. Fuel cost billed separately.",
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
          { "@type": "ListItem", position: 3, name: "Fuel Delivery", item: `${BASE_URL}/services/fuel-delivery` },
          { "@type": "ListItem", position: 4, name: "Rawalpindi", item: PAGE_URL },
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=800&q=80')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-red-400 text-sm font-semibold mb-4">
            <Link href="/services" className="hover:text-red-300 transition-colors">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services/fuel-delivery" className="hover:text-red-300 transition-colors">Fuel Delivery</Link>
            <ChevronRight className="h-4 w-4" />
            <span>Rawalpindi</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Fuel className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Petrol &amp; Fuel Delivery in Rawalpindi
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-600/90 text-white text-sm font-bold px-4 py-1.5 rounded-full">
              From Rs. 2,000
            </span>
            <span className="text-gray-400 text-sm">
              We quote the exact price on the call
            </span>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mb-8">
            Dusk on Adiala Road. The car coughs and dies with no pump in sight. You coast to the shoulder and the engine will not turn over. Call 0326 9751717. We bring petrol or diesel to your location and wait until the engine starts.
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
                Petrol and Diesel Delivery Across Rawalpindi
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Rawalpindi&apos;s outer roads have long stretches between petrol pumps. On Adiala
                Road, GT Road past Rawat, and the Taxila corridor, the nearest station can be
                kilometres away. If your tank runs dry, walking to a pump through bazaar traffic in
                Saddar or along a dual carriageway at night is slow and dangerous.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We bring 5 to 10 litres of petrol or diesel to your location. We pour it in, wait
                until the engine starts, and point you to the nearest pump.
              </p>
              <ul className="space-y-3">
                {[
                  "Petrol and diesel delivery to your location",
                  "5 to 10 litres, enough to reach the nearest pump",
                  "ETA and the driver's name on the call",
                  "We wait until the engine starts",
                  "From Rs. 2,000. Price confirmed before dispatch",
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
                src="https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=800&q=80"
                alt="Fuel delivery canister being carried to a car in Rawalpindi"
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
              { icon: Clock, label: "Around 30 Min", sub: "Across Rawalpindi" },
              { icon: Shield, label: "From Rs. 2,000", sub: "Quoted on the phone" },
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
            Areas and Roads We Cover in Rawalpindi
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Saddar to Bahria Town, GT Road to DHA.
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
            When to Call for Fuel Delivery in Rawalpindi
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Out of Petrol on GT Road Near Rawat",
                desc: "Heavy traffic, narrow shoulders. Call us and stay inside the vehicle. We bring fuel to you.",
              },
              {
                title: "Diesel Runs Dry in Bahria Town Phase 4",
                desc: "Long internal roads with no fuel stations. We deliver to any phase.",
              },
              {
                title: "Empty Tank on Murree Road at Night",
                desc: "No nearby pump and no way to walk safely along a dual carriageway at night. Call us 24/7.",
              },
              {
                title: "Stuck in Saddar's Bazaar Traffic with No Fuel",
                desc: "Tight lanes, parked vehicles on both sides. We navigate to your location and pour the fuel in.",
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
                desc: "Tell us where you are and whether you need petrol or diesel. We give you an ETA and the driver's name.",
              },
              {
                step: "2. Fuel Delivered, Engine Running",
                desc: "We pour 5 to 10 litres into your tank and wait until the engine starts.",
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
            Fuel Delivery Price in Rawalpindi
          </h2>
          <p className="text-gray-600 mb-2">
            Fuel delivery in Rawalpindi: <strong>from Rs. 2,000</strong>. We quote the exact
            price on the call.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            We bring 5 to 10 litres of petrol or diesel to your location.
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
            Rawalpindi Fuel Delivery FAQs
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
            Fuel Delivery in Other Cities
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            We also provide 24/7 fuel delivery in these cities.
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
                  Fuel Delivery in {c.city}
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
              { label: "Fuel Delivery (All Cities)", href: "/services/fuel-delivery" },
              { label: "Rawalpindi Area Page", href: "/areas/roadside-recovery-service-in-rawalpindi" },
              { label: "Jump Start in Rawalpindi", href: "/services/jumpstart-in-rawalpindi" },
              { label: "Tyre Change in Rawalpindi", href: "/services/tyre-change-in-rawalpindi" },
              { label: "Car Recovery in Rawalpindi", href: "/services/car-recovery-and-towing-in-rawalpindi" },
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
          <h2 className="text-3xl font-extrabold mb-4">Out of Fuel in Rawalpindi?</h2>
          <p className="text-gray-400 mb-8">
            One call and we bring petrol or diesel to your location. Saddar to Bahria Town, 24/7.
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
