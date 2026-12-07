import type { Metadata } from "next";
import Link from "next/link";
import { Fuel, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/fuel-delivery-in-islamabad`;

export const metadata: Metadata = {
  title: { absolute: "Petrol Delivery in Islamabad | Fuel Delivery From Rs. 2,000" },
  description:
    "Out of petrol in Islamabad? We bring petrol or diesel to you 24/7. From Rs. 2,000, around 30 minutes. Call 0326 9751717.",
  alternates: { canonical: "/services/fuel-delivery-in-islamabad" },
  openGraph: {
    title: "Petrol Delivery in Islamabad | Fuel Delivery From Rs. 2,000",
    description:
      "Out of petrol in Islamabad? We bring petrol or diesel to you 24/7. From Rs. 2,000, around 30 minutes. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", alt: "Fuel delivery service in Islamabad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petrol Delivery in Islamabad | Fuel Delivery From Rs. 2,000",
    description:
      "Out of petrol in Islamabad? We bring petrol or diesel to you 24/7. From Rs. 2,000, around 30 minutes. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80"],
  },
};

const areas = [
  "F-6, F-7, F-8, F-10, F-11",
  "G-8, G-9, G-10, G-11, G-13",
  "I-8, I-9, I-10, I-14, I-16",
  "Blue Area & Jinnah Avenue",
  "Islamabad Expressway",
  "Srinagar Highway",
  "E-11, D-12, H-13",
  "Bahria Enclave",
  "Zero Point & Faizabad",
  "Golra, Tarlai, Sohan, Bani Gala",
];

const faqItems = [
  {
    q: "How much does fuel delivery cost in Islamabad?",
    a: "From Rs. 2,000 covers delivery. The fuel itself is billed separately. We confirm the full price on the call before dispatch.",
  },
  {
    q: "How long does it take you to reach me?",
    a: "Around 30 minutes across Islamabad. We give you an ETA and the driver’s name when you call.",
  },
  {
    q: "How much fuel do you bring?",
    a: "5 to 10 litres. That is enough to reach the nearest pump.",
  },
  {
    q: "Do you deliver diesel as well as petrol?",
    a: "Yes. Tell us your fuel type on the call. We carry both petrol and diesel.",
  },
  {
    q: "What if my engine won’t start after refuelling?",
    a: "If the engine has run completely dry, it may need a moment to start after refuelling. Turn the key a few times. If it still won’t start, tell us and we’ll send recovery.",
  },
  {
    q: "Is the fuel included in the price?",
    a: "No. From Rs. 2,000 covers delivery. The petrol or diesel is billed separately, and we confirm the total on the call.",
  },
];

const otherCities = [
  { city: "Rawalpindi", href: "/services/fuel-delivery-in-rawalpindi" },
  { city: "Lahore", href: "/services/fuel-delivery-in-lahore" },
  { city: "Murree", href: "/services/fuel-delivery-in-murree" },
];

export default function FuelDeliveryIslamabadPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Petrol & Fuel Delivery in Islamabad",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 petrol and diesel delivery covering all Islamabad sectors, Expressway, Srinagar Highway and surrounding areas. From Rs. 2,000.",
      },
      {
        "@type": "Service",
        name: "Fuel Delivery in Islamabad",
        description:
          "24/7 petrol and diesel delivery across Islamabad. We bring 5 to 10 litres to your location. From Rs. 2,000.",
        serviceType: "Fuel Delivery",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Islamabad" },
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
          { "@type": "ListItem", position: 4, name: "Islamabad", item: PAGE_URL },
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
            <span>Islamabad</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Fuel className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Petrol &amp; Fuel Delivery in Islamabad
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
            6am at Zero Point interchange, heading for the airport. The needle is on empty and the nearest pump is a loop away. You are stuck in the merge lane with nowhere to pull over safely. Call 0326 9751717. We bring petrol or diesel to you and wait until the engine starts.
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
                Petrol and Diesel Delivery Across Islamabad
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Islamabad&apos;s petrol pumps sit off the main corridors. The sector grid forces long
                detours if you miss the nearest one. If the needle is below the red line on Srinagar
                Highway or the Expressway, you may not make it to the pump and back. Running out of
                fuel on a fast road is dangerous. Do not leave your vehicle to walk for fuel.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We bring 5 to 10 litres of petrol or diesel straight to your car. We pour it in,
                wait until the engine starts, and point you to the nearest pump.
              </p>
              <ul className="space-y-3">
                {[
                  "Petrol and diesel. Tell us your fuel type on the call",
                  "5 to 10 litres, enough to reach the nearest pump",
                  "ETA and the driver's name when you call",
                  "We wait until the engine starts before we leave",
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
                alt="Fuel delivery canister being carried to a car in Islamabad"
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
              { icon: Clock, label: "Around 30 Min", sub: "Across Islamabad sectors" },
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
            Areas and Roads We Cover in Islamabad
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Every sector, highway and housing society in Islamabad.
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
            When to Call for Fuel Delivery in Islamabad
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Fuel Gauge Hits Empty on Park Road",
                desc: "Pull over safely, hazards on, call us. Do not try to reach the next pump if the engine is already sputtering.",
              },
              {
                title: "Out of Petrol in a Sector Car Park",
                desc: "Sector car parks are far from the nearest pump. Call us instead of walking along a service road.",
              },
              {
                title: "Diesel Hilux Runs Dry Near Faisal Mosque",
                desc: "Diesel engines can be harder to restart after running completely dry. We bring diesel and wait until the engine turns over.",
              },
              {
                title: "Empty Tank After a Late-Night Drive Through Blue Area",
                desc: "No pumps open nearby at 2am. We deliver 24/7.",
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
            Fuel Delivery Price in Islamabad
          </h2>
          <p className="text-gray-600 mb-2">
            Fuel delivery in Islamabad: <strong>from Rs. 2,000</strong>. We quote the exact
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
            Islamabad Fuel Delivery FAQs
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
              { label: "Islamabad Area Page", href: "/areas/roadside-recovery-service-in-islamabad" },
              { label: "Jump Start in Islamabad", href: "/services/jumpstart-in-islamabad" },
              { label: "Tyre Change in Islamabad", href: "/services/tyre-change-in-islamabad" },
              { label: "Car Recovery in Islamabad", href: "/services/car-recovery-and-towing-in-islamabad" },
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
          <h2 className="text-3xl font-extrabold mb-4">Out of Fuel in Islamabad?</h2>
          <p className="text-gray-400 mb-8">
            One call and we bring petrol or diesel to your location. All sectors covered, 24/7.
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
