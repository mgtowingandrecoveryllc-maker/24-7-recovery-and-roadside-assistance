import type { Metadata } from "next";
import Link from "next/link";
import { Fuel, Phone, ChevronRight, CheckCircle, Clock, Shield, MapPin } from "lucide-react";

const BASE_URL = "https://roadrecoveryservice.com";
const PAGE_URL = `${BASE_URL}/services/fuel-delivery-in-murree`;

export const metadata: Metadata = {
  title: { absolute: "Petrol Delivery in Murree | Fuel Delivery From Rs. 2,000" },
  description:
    "Out of fuel in Murree or Galyat? 24/7 petrol and diesel delivery on the Expressway and Kashmir Road. From Rs. 2,000. Call 0326 9751717.",
  alternates: { canonical: "/services/fuel-delivery-in-murree" },
  openGraph: {
    title: "Petrol Delivery in Murree | Fuel Delivery From Rs. 2,000",
    description:
      "Out of fuel in Murree or Galyat? 24/7 petrol and diesel delivery on the Expressway and Kashmir Road. From Rs. 2,000. Call 0326 9751717.",
    url: PAGE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80", alt: "Fuel delivery service on a mountain road near Murree" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petrol Delivery in Murree | Fuel Delivery From Rs. 2,000",
    description:
      "Out of fuel in Murree or Galyat? 24/7 petrol and diesel delivery on the Expressway and Kashmir Road. From Rs. 2,000. Call 0326 9751717.",
    images: ["https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?w=1200&q=80"],
  },
};

const areas = [
  "Islamabad-Murree Expressway (full route)",
  "Ghora Gali & Changla Gali",
  "Mall Road & GPO Chowk",
  "Bhurban & PC Hotel area",
  "Patriata (New Murree)",
  "Kashmir Road & Kohala Road",
  "Nathia Gali road",
  "Pindi Point & Kashmir Point",
  "Lower Topa & Upper Topa",
  "Sunny Bank & Jhika Gali",
];

const faqItems = [
  {
    q: "How much does fuel delivery cost in Murree?",
    a: "From Rs. 2,000 covers delivery. The fuel itself is billed separately. We confirm the full price on the call before dispatch.",
  },
  {
    q: "How long does it take you to reach me in Murree?",
    a: "30 to 50 minutes depending on the road. Mall Road and Expressway calls are fastest. We give you an honest ETA when you call.",
  },
  {
    q: "How much fuel do you bring?",
    a: "5 to 10 litres. That gets you to the nearest station or down to Islamabad.",
  },
  {
    q: "Why did my tank run out before the gauge showed empty?",
    a: "On steep gradients, fuel sloshes to the back of the tank and the sender reads higher than the actual level. If the engine stutters on a climb, pull over immediately.",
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
  { city: "Islamabad", href: "/services/fuel-delivery-in-islamabad" },
  { city: "Rawalpindi", href: "/services/fuel-delivery-in-rawalpindi" },
  { city: "Lahore", href: "/services/fuel-delivery-in-lahore" },
];

export default function FuelDeliveryMurreePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        name: "24/7 Petrol & Fuel Delivery in Murree",
        url: PAGE_URL,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        description:
          "24/7 petrol and diesel delivery in Murree and Galyat including the Expressway, Kashmir Road and Bhurban. From Rs. 2,000.",
      },
      {
        "@type": "Service",
        name: "Fuel Delivery in Murree",
        description:
          "24/7 petrol and diesel delivery for cars, SUVs and vans in Murree and the Galyat region. From Rs. 2,000.",
        serviceType: "Fuel Delivery",
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "City", name: "Murree" },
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
          { "@type": "ListItem", position: 4, name: "Murree", item: PAGE_URL },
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
            <span>Murree</span>
          </div>
          <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
            <Fuel className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            24/7 Petrol &amp; Fuel Delivery in Murree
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
            Sunday afternoon on Kashmir Road, climbing towards Sunny Bank. The tank is nearly empty and the engine starts to stutter on the slope. You pull into a lay-by but there is no pump for kilometres. Call 0326 9751717. We bring petrol or diesel to your location and wait until the engine starts.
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
                Petrol and Diesel Delivery in Murree and Galyat
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Fuel can starve on a gradient before the gauge reads zero. The sender sits at the
                back of the tank, and on a steep climb the fuel sloshes away from it. The gauge
                says you have enough. The engine says otherwise. Pumps are far apart in the hills,
                and if the engine cuts out on a slope, the car can roll.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Stay in the vehicle with the handbrake on and call us. We bring 5 to 10 litres of
                petrol or diesel, pour it in, and wait until the engine starts. That is enough to
                reach the nearest pump or to get down to Islamabad.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our trucks carry ice-chains and can recover cars in snow. Tell us the road
                conditions on the call.
              </p>
              <ul className="space-y-3">
                {[
                  "Petrol and diesel delivery to your location",
                  "5 to 10 litres, enough to reach the nearest pump",
                  "ETA and the driver's name on the call",
                  "We wait until the engine starts",
                  "Our trucks carry ice-chains for winter conditions",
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
                alt="Fuel delivery canister being carried to a vehicle on a mountain road near Murree"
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
              { icon: Clock, label: "30 to 50 Min Response", sub: "Depending on the road" },
              { icon: Shield, label: "From Rs. 2,000", sub: "Quoted on the phone" },
              { icon: Phone, label: "24/7 Mountain Dispatch", sub: "Nights, weekends, holidays" },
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
            The full Expressway route, Murree town and the Galyat hill roads.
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
            When to Call for Fuel Delivery in Murree
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Fuel Runs Out on the Expressway Climb Near Ghora Gali",
                desc: "The gradient drains the tank faster than the gauge shows. Call us before the engine cuts out if you can.",
              },
              {
                title: "Empty Tank at a Hotel Car Park in Bhurban",
                desc: "No fuel station nearby. We deliver to the car park.",
              },
              {
                title: "Diesel Runs Dry on Nathia Gali Road",
                desc: "Diesel engines need extra care after running dry on a gradient. We bring diesel and wait until it starts.",
              },
              {
                title: "Fuel Light On During the Descent from Mall Road",
                desc: "Coasting downhill saves fuel but the pump may still be too far. Call us and pull over safely.",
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
            Fuel Delivery Price in Murree
          </h2>
          <p className="text-gray-600 mb-2">
            Fuel delivery in Murree: from <strong>Rs. 2,000</strong>. We quote the exact price
            on the call.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            We deliver petrol or diesel directly to your tank so you can drive to the nearest station
            or back down to Islamabad.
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
            Murree Fuel Delivery FAQs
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
            We also deliver petrol and diesel 24/7 in these cities.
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
              { label: "Murree Area Page", href: "/areas/roadside-recovery-service-in-murree" },
              { label: "Jump Start in Murree", href: "/services/jumpstart-in-murree" },
              { label: "Tyre Change in Murree", href: "/services/tyre-change-in-murree" },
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
          <h2 className="text-3xl font-extrabold mb-4">Out of Fuel in Murree?</h2>
          <p className="text-gray-400 mb-8">
            One call and we bring petrol or diesel to your location. Expressway to Galyat, 24/7.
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
