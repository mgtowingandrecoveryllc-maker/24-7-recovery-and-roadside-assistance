import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/car-lockout-in-murree`;

export const metadata: Metadata = {
  title: { absolute: "Car Lockout Service in Murree | Keys Locked in Car, 24/7" },
  description:
    "Keys locked in your car in Murree or Galyat? 24/7 lockout help at Bhurban, Patriata, Kashmir Road and the Expressway. Rs. 2,000 within 45 km, 30 to 50 minutes. Call 0326 9751717.",
  alternates: { canonical: "/services/car-lockout-in-murree" },
  openGraph: {
    title: "Car Lockout Service in Murree | Keys Locked in Car, 24/7",
    description:
      "Keys locked in your car in Murree or Galyat? 24/7 lockout help at Bhurban, Patriata, Kashmir Road and the Expressway. Rs. 2,000 within 45 km, 30 to 50 minutes. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80", alt: "Car lockout service technician in Murree" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Lockout Service in Murree | Keys Locked in Car, 24/7",
    description:
      "Keys locked in your car in Murree or Galyat? 24/7 lockout help at Bhurban, Patriata, Kashmir Road and the Expressway. Rs. 2,000 within 45 km, 30 to 50 minutes. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1730514785075-b065c757b653?w=1200&q=80"],
  },
};

const areas = [
  "Mall Road & GPO Chowk",
  "Bhurban & PC Hotel Road",
  "Patriata (New Murree)",
  "Ghora Gali & Lower Topa",
  "Kashmir Point & Pindi Point",
  "Nathia Gali road & Ayubia",
  "Islamabad-Murree Expressway",
  "Chattar & Jhika Gali",
];

const faqItems = [
  {
    q: "How much does lockout help cost in Murree?",
    a: "Rs. 2,000 within 45 km. Beyond 45 km, we confirm the price on the call before dispatch.",
  },
  {
    q: "How long until you reach me in Murree?",
    a: "30 to 50 minutes depending on the road. Expressway and Murree town calls are fastest. Nathia Gali and Bhurban take longer because of the winding hill roads.",
  },
  {
    q: "Can you reach Nathia Gali or Bhurban?",
    a: "Yes. We cover the Expressway, Mall Road, Bhurban, Patriata, and all hill roads up to Nathia Gali.",
  },
  {
    q: "What if it is snowing?",
    a: "Our trucks carry ice-chains. Tell us the road conditions on the call.",
  },
  {
    q: "What if a child or pet is inside?",
    a: "Tell us when you call if a child or pet is inside. If they are in distress, call Rescue 1122 as well.",
  },
];

const otherCities = [
  { city: "Islamabad", href: "/services/car-lockout-in-islamabad" },
  { city: "Rawalpindi", href: "/services/car-lockout-in-rawalpindi" },
  { city: "Lahore", href: "/services/car-lockout-in-lahore" },
];

export default function CarLockoutMurreePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Car Lockout Service in Murree",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 car lockout service in Murree and Galyat. Bhurban, Patriata, Kashmir Point, the Expressway. Rs. 2,000 within 45 km.",
      },
      {
        "@type": "Service",
        name: "Car Lockout Service in Murree",
        description:
          "24/7 car lockout help in Murree and Galyat. Slim-jim and air-wedge kit. Rs. 2,000 within 45 km.",
        serviceType: "Car Lockout",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Murree" },
        url: PAGE_URL,
        offers: {
          "@type": "Offer",
          price: 2000,
          priceCurrency: "PKR",
          description: "Rs. 2,000 within 45 km",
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
          { "@type": "ListItem", position: 3, name: "Lockout Help", item: `${BASE_URL}/services/lockout-help` },
          { "@type": "ListItem", position: 4, name: "Car Lockout in Murree", item: PAGE_URL },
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1730514785075-b065c757b653?w=800&q=80')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-red-400 text-sm font-semibold mb-4">
            <Link href="/services" className="hover:text-red-300 transition-colors">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services/lockout-help" className="hover:text-red-300 transition-colors">Lockout Help</Link>
            <ChevronRight className="h-4 w-4" />
            <span>Murree</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Lock className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Car Lockout Service in Murree
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-600/90 text-white text-sm font-bold px-4 py-1.5 rounded-full">
              Rs. 2,000 within 45 km
            </span>
            <span className="text-gray-400 text-sm">
              Further away? We confirm the price on the call before dispatch.
            </span>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mb-8">
            Dusk at Patriata. You step out to take a photo, the wind shuts the door, and the keys are inside with the engine off. The temperature is dropping and your family is waiting at the railing. Call 0326 9751717. We use a slim-jim and air-wedge to open the door without damage.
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
                Cold Car Parks and Tourists Without a Spare Key
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Murree&apos;s viewpoints and hotel car parks are where lockouts hurt most. You are far from home, the temperature is dropping, and no one nearby has the tools to open your car. Most tourists do not carry a spare key on a day trip.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Tell us the make and model on the call and we&apos;ll confirm we can open it. Our trucks carry ice-chains and can recover cars in snow. Tell us the road conditions on the call.
              </p>
              <ul className="space-y-3">
                {[
                  "Slim-jim and air-wedge entry. No window breaking",
                  "Works on most car makes and models",
                  "ETA and the driver's name when you call",
                  "Rs. 2,000 within 45 km. Price confirmed before dispatch",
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
                src="https://images.unsplash.com/photo-1730514785075-b065c757b653?w=800&q=80"
                alt="Technician using a slim-jim tool to unlock a car in Murree"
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
              { icon: Clock, label: "30 to 50 Min", sub: "Depending on the road" },
              { icon: Shield, label: "Rs. 2,000", sub: "Within 45 km" },
              { icon: Phone, label: "24/7 Dispatch", sub: "Weekends and holidays included" },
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
            Areas and Roads We Cover in Murree
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Mall Road, the Expressway, and every hill road from Ghora Gali to Nathia Gali.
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
            When to Call for Lockout Help in Murree
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Keys Locked in After Check-in at a Bhurban Hotel Car Park",
                desc: "You unload the bags, shut the door, and the keys are sitting on the dashboard. The hotel staff cannot help. Call us and we open the door.",
              },
              {
                title: "Keys on the Seat at a Viewpoint Near Kashmir Point",
                desc: "You stop for a photo at a viewpoint. The door closes and the keys are inside. The temperature is dropping and you have no spare key. We reach Murree town in 30 to 50 minutes depending on the road.",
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
                desc: "Tell us where you are and the car make and model. We give you an ETA and the driver's name.",
              },
              {
                step: "2. We Open the Door",
                desc: "Slim-jim and air-wedge, no damage. We confirm the car is yours before we leave.",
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
            Lockout Price in Murree
          </h2>
          <p className="text-gray-600 mb-2">
            Car lockout help in Murree: <strong>Rs. 2,000 within 45 km</strong>. Beyond 45 km, we confirm the price on the call.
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
            Murree Car Lockout FAQs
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
            Car Lockout Help in Other Cities
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            We also provide 24/7 lockout help in these cities.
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
                  Car Lockout in {c.city}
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
              { label: "Lockout Help (All Cities)", href: "/services/lockout-help" },
              { label: "Murree Area Page", href: "/areas/roadside-recovery-service-in-murree" },
              { label: "Jump Start in Murree", href: "/services/jumpstart-in-murree" },
              { label: "Tyre Change in Murree", href: "/services/tyre-change-in-murree" },
              { label: "Fuel Delivery in Murree", href: "/services/fuel-delivery-in-murree" },
              { label: "Car Recovery in Murree", href: "/services/car-recovery-and-towing-in-murree" },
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
          <h2 className="text-3xl font-extrabold mb-4">Locked Out in Murree?</h2>
          <p className="text-gray-400 mb-8">
            One call and we open your car. Mall Road, Bhurban, Patriata and every hill road, 24/7.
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
