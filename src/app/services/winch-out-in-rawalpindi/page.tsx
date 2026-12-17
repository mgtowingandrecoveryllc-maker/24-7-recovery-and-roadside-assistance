import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/winch-out-in-rawalpindi`;

export const metadata: Metadata = {
  title: { absolute: "Car Winch-Out & Stuck Car Recovery in Rawalpindi | Base Price Rs. 8,000" },
  description:
    "Car stuck in mud or a ditch in Rawalpindi? 24/7 winch recovery near Chakri Road, Adiala Road and Bahria Town. Base price Rs. 8,000. Call 0326 9751717.",
  alternates: { canonical: "/services/winch-out-in-rawalpindi" },
  openGraph: {
    title: "Car Winch-Out & Stuck Car Recovery in Rawalpindi | Base Price Rs. 8,000",
    description:
      "Car stuck in mud or a ditch in Rawalpindi? 24/7 winch recovery near Chakri Road, Adiala Road and Bahria Town. Base price Rs. 8,000. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80", alt: "Winch-out recovery truck in Rawalpindi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Winch-Out & Stuck Car Recovery in Rawalpindi | Base Price Rs. 8,000",
    description:
      "Car stuck in mud or a ditch in Rawalpindi? 24/7 winch recovery near Chakri Road, Adiala Road and Bahria Town. Base price Rs. 8,000. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1554863804-69546eb96737?w=1200&q=80"],
  },
};

const areas = [
  "Chakri Road",
  "Adiala Road",
  "Dhamial Road",
  "GT Road",
  "Murree Road",
  "Bahria Town outer phases",
  "Rawat",
];

const faqItems = [
  {
    q: "How much does winch-out cost in Rawalpindi?",
    a: "Base price is Rs. 8,000. The final price depends on distance and the situation. We confirm it on the call before dispatch.",
  },
  {
    q: "Can you reach Bahria Town outer phases?",
    a: "Yes. Give us your phase and block. The access tracks are where most of these calls come from.",
  },
  {
    q: "How long until you reach me?",
    a: "Around 30 minutes across Rawalpindi.",
  },
  {
    q: "My car stalled in flood water. Can you recover it?",
    a: "Yes. Do not restart the engine. Call us and we'll winch it out. If the car needs towing to a workshop after that, we load it onto the flatbed.",
  },
  {
    q: "What should I do while waiting?",
    a: "Stop spinning the wheels, switch off the engine and wait for us.",
  },
];

const otherCities = [
  { city: "Islamabad", href: "/services/winch-out-in-islamabad" },
  { city: "Lahore", href: "/services/winch-out-in-lahore" },
  { city: "Murree", href: "/services/winch-out-in-murree" },
];

export default function WinchOutRawalpindiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Car Winch-Out & Stuck Car Recovery in Rawalpindi",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 winch-out recovery across Rawalpindi. Base price Rs. 8,000.",
      },
      {
        "@type": "Service",
        name: "Car Winch-Out Recovery in Rawalpindi",
        description:
          "24/7 winch-out recovery for stuck cars across Rawalpindi. Base price Rs. 8,000. Final price depends on distance and the situation.",
        serviceType: "Winch-Out Recovery",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Rawalpindi" },
        url: PAGE_URL,
        offers: {
          "@type": "Offer",
          price: 8000,
          priceCurrency: "PKR",
          description: "Base price Rs. 8,000. Final price depends on distance and the situation.",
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
          { "@type": "ListItem", position: 3, name: "Winch-Out", item: `${BASE_URL}/services/winch-out` },
          { "@type": "ListItem", position: 4, name: "Winch-Out in Rawalpindi", item: PAGE_URL },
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554863804-69546eb96737?w=800&q=80')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-red-400 text-sm font-semibold mb-4">
            <Link href="/services" className="hover:text-red-300 transition-colors">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services/winch-out" className="hover:text-red-300 transition-colors">Winch-Out</Link>
            <ChevronRight className="h-4 w-4" />
            <span>Rawalpindi</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Anchor className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Car Winch-Out Recovery in Rawalpindi
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-600/90 text-white text-sm font-bold px-4 py-1.5 rounded-full">
              Base price Rs. 8,000
            </span>
            <span className="text-gray-400 text-sm">
              The final price depends on distance and the situation. We confirm it on the call before dispatch.
            </span>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mb-8">
            Night after rain on a farmhouse track off Chakri Road. The sedan slides sideways into the ditch. Call 0326 9751717. We send a truck with a winch and pull you back to the road.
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
                Construction Mud Around the Outer Phases and Unpaved Shortcuts
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Rawalpindi&apos;s expansion pushes new housing schemes further from the main roads. The access tracks to outer phases of Bahria Town, plots off Chakri Road, and farmhouse lanes off Adiala Road are unpaved. After rain, they turn to clay. Sedans and low cars slide off the crown of the track into the ditch on either side.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Tell us the vehicle and where it&apos;s stuck on the call and we&apos;ll confirm whether we can pull it out.
              </p>
              <ul className="space-y-3">
                {[
                  "Winch recovery for cars, SUVs, vans and pickups",
                  "Flatbed towing available if the car needs a workshop after",
                  "ETA and the driver's name when you call",
                  "Base price Rs. 8,000. Final price confirmed before dispatch",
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
                src="https://images.unsplash.com/photo-1554863804-69546eb96737?w=800&q=80"
                alt="Winch-out recovery truck pulling a car from a ditch in Rawalpindi"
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
              { icon: Shield, label: "Base Rs. 8,000", sub: "Final price confirmed on call" },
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
            Areas We Cover for Winch-Out in Rawalpindi
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Outer phases, farmhouse tracks and main roads across Rawalpindi.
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
            When to Call for Winch-Out in Rawalpindi
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Car Stuck on a Flooded Stretch Near a Nullah Leh Crossing",
                desc: "Nullah Leh overflows during heavy rain and low-lying roads flood. If your car stalls in the water and cannot reverse, do not restart the engine. Call us.",
              },
              {
                title: "Wheel in a Drain Behind a Wedding Hall on Dhamial Road",
                desc: "You reverse into a gap behind the hall and a rear wheel drops into an uncovered drain. The car is tilted and won't drive out.",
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
                desc: "Tell us where the car is stuck, the vehicle type, and how deep it is. We give you an ETA and the driver's name.",
              },
              {
                step: "2. We Pull You Out",
                desc: "The winch attaches to your vehicle and pulls it back to solid ground. If the car needs towing after that, we load it onto the flatbed.",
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
            Winch-Out Price in Rawalpindi
          </h2>
          <p className="text-gray-600 mb-2">
            Car winch-out recovery in Rawalpindi: <strong>base price Rs. 8,000</strong>. The final price depends on distance and the situation. We confirm it on the call before dispatch.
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
            Rawalpindi Winch-Out FAQs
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
            Winch-Out Recovery in Other Cities
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            We also provide 24/7 winch-out recovery in these cities.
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
                  Winch-Out in {c.city}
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
              { label: "Winch-Out (All Cities)", href: "/services/winch-out" },
              { label: "Rawalpindi Area Page", href: "/areas/roadside-recovery-service-in-rawalpindi" },
              { label: "Jump Start in Rawalpindi", href: "/services/jumpstart-in-rawalpindi" },
              { label: "Tyre Change in Rawalpindi", href: "/services/tyre-change-in-rawalpindi" },
              { label: "Fuel Delivery in Rawalpindi", href: "/services/fuel-delivery-in-rawalpindi" },
              { label: "Car Lockout in Rawalpindi", href: "/services/car-lockout-in-rawalpindi" },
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
          <h2 className="text-3xl font-extrabold mb-4">Car Stuck in Rawalpindi?</h2>
          <p className="text-gray-400 mb-8">
            One call and we pull you out. 24/7 across Rawalpindi.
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
