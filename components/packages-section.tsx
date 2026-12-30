"use client";

import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKAGES = [
  {
    name: "Ultra Frame",
    rate: "₹1,099",
    unit: "/sq ft",
    subtitle: "Structure Only",
    badge: "RCC Core",
    highlights: [
      "Excavation, PCC, footing & plinth beam",
      "IS 456 / 1786 RCC frame & slab casting",
      "Brickwork & internal/external plaster",
      "Engineer-supervised curing & cube tests",
    ],
  },
  {
    name: "Smart Home",
    rate: "₹1,699",
    unit: "/sq ft",
    subtitle: "Complete Essential",
    badge: "Popular",
    featured: true,
    highlights: [
      "Complete structure + electrical & plumbing",
      "Quality vitrified tiles, doors & windows",
      "POP/putty & interior/exterior paint",
      "Stage-wise payment schedule & handover",
    ],
  },
  {
    name: "Elite Home",
    rate: "₹1,899",
    unit: "/sq ft",
    subtitle: "Enhanced Specs",
    badge: "Upgraded",
    highlights: [
      "Upgraded brand fixtures & sanitaryware",
      "Enhanced waterproofing & tile finishes",
      "Designer main door & UPVC/aluminium specs",
      "Dedicated site engineer progress updates",
    ],
  },
  {
    name: "Royale Home",
    rate: "₹2,199",
    unit: "/sq ft",
    subtitle: "Premium Living",
    badge: "Signature",
    highlights: [
      "Premium architectural finishes & elevation",
      "High-grade flooring, fittings & lighting",
      "Enhanced thermal/weather protection",
      "Priority quality audits & documentation",
    ],
  },
];

export default function PackagesSection() {
  const openWhatsAppSpecs = (pkgName: string) => {
    const msg = `Namaste ESTARRA! Please share the detailed specification sheet for the ${pkgName} construction package for my plot in Lucknow.`;
    window.open(`https://wa.me/917800074443?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="packages" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Lucknow Construction Packages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Transparent Starting Rates
          </h2>
          <p className="text-slate-600 text-base">
            Designed. Engineered. Executed. Indicative starting prices per sq ft built-up area based on ESTARRA designs across Lucknow and nearby areas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
                pkg.featured
                  ? "bg-slate-900 text-white shadow-xl ring-2 ring-amber-500"
                  : "bg-white text-slate-900 shadow-sm border border-slate-200 hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      pkg.featured
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                <p
                  className={`text-xs mt-1 ${
                    pkg.featured ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {pkg.subtitle}
                </p>
                <div className="mt-4 mb-5 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold">{pkg.rate}</span>
                  <span
                    className={`text-sm ${
                      pkg.featured ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {pkg.unit}*
                  </span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? "text-amber-400" : "text-emerald-600"
                        }`}
                      />
                      <span
                        className={pkg.featured ? "text-slate-200" : "text-slate-600"}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => openWhatsAppSpecs(pkg.name)}
                className={`w-full ${
                  pkg.featured
                    ? "bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold"
                    : "bg-slate-900 hover:bg-slate-800 text-white"
                }`}
              >
                Get Spec Sheet on WhatsApp
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 text-center mt-6 max-w-3xl mx-auto">
          *Indicative starting rates per sq ft built-up area based on ESTARRA designs. Architectural &amp; structural design ₹35/sq ft (one-time). GST extra. Final rate confirmed on approved drawings. Detailed specification tables shared on WhatsApp (+91 78000 74443).
        </p>

        <div className="mt-10 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 md:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              New Interactive Portal
            </div>
            <h3 className="text-2xl font-bold">
              Explore ESTARRA Knowledge Hub, Smart Tools &amp; Client Tracker Demo
            </h3>
            <p className="text-slate-300 text-sm">
              Scroll-to-Build Villa, 360° Interactive Concept View, 14-Section IS-Code Engineering Guide, 2-Step Plot Quiz, 6 Engineering Audit Services, and Stage-Wise Payment Reminder Tracker.
            </p>
          </div>
          <a
            href="/experience/index.html"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm shrink-0 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Launch Interactive Experience
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
