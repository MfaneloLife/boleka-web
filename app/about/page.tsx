import type { Metadata } from "next";
import Link from "next/link";
import AppShellClient from "@/src/components/layout/AppShellClient";

export const metadata: Metadata = {
  title: "About E-BOLEKA | Peer-to-Peer Equipment Rental & Resale Marketplace",
  description:
    "E-BOLEKA (Pty) Ltd is South Africa's peer-to-peer and commercial equipment rental and resale marketplace. Learn about our mission, company profile, and how to reach us.",
  keywords: [
    "about eboleka",
    "E-Boleka (Pty) Ltd",
    "equipment rental South Africa",
    "peer-to-peer marketplace South Africa",
    "rent tools machinery electronics SA",
    "E-Boleka company profile",
  ],
  openGraph: {
    title: "About E-BOLEKA | Peer-to-Peer Equipment Rental & Resale Marketplace",
    description:
      "Unlocking value from idle tools, machinery, electronics, and event gear for everyday South Africans and local businesses.",
    type: "website",
    locale: "en_ZA",
    siteName: "E-BOLEKA",
    url: "https://eboleka.co.za/about",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "E-BOLEKA Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About E-BOLEKA | Peer-to-Peer Equipment Rental & Resale Marketplace",
    description:
      "South Africa's peer-to-peer and commercial equipment rental and resale marketplace.",
    images: ["/logo.png"],
  },
  alternates: { canonical: "https://eboleka.co.za/about" },
  robots: { index: true, follow: true },
};

const howItWorks = [
  {
    title: "Zero Upfront Listing Fees",
    description:
      "Equipment owners and businesses list inventory for free with no monthly subscription costs. A simple 6% commission applies only on completed, paid bookings.",
    icon: "🏷️",
  },
  {
    title: "Direct Communication & Secure Payments",
    description:
      "Built-in messaging between renters and owners, paired with secure local checkout via Payfast.",
    icon: "💬",
  },
  {
    title: "Local & Nationwide Reach",
    description:
      "Connecting communities — from Katlehong and Ekurhuleni to greater Gauteng and across South Africa.",
    icon: "🇿🇦",
  },
];

const companyDetails = [
  { label: "Legal Name", value: "E-BOLEKA (Pty) Ltd" },
  {
    label: "Registration No",
    value: "2026/157907/07 (Registered with CIPC)",
  },
  {
    label: "B-BBEE Status",
    value: "Level 1 Contributor (100% Black Youth-Owned Exempted Micro Enterprise / EME)",
  },
  {
    label: "Founder & Director",
    value:
      "Mfanelo Life Nxumalo (Founder, Managing Director & Lead Full-Stack Software Developer)",
  },
  {
    label: "Location",
    value: "277 Magagula Heights, Katlehong, Ekurhuleni, Gauteng, 1431, South Africa",
  },
];

export default function AboutPage() {
  return (
    <AppShellClient>
      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="bg-gradient-to-br from-orange-500 to-amber-500">
          <div className="max-w-4xl mx-auto px-4 py-16 sm:py-20 text-center text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-semibold mb-4">
              About E-BOLEKA
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              South Africa&apos;s Equipment Rental & Resale Marketplace
            </h1>
            <p className="mt-4 text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
              E-BOLEKA unlocks value from idle tools, machinery, electronics, and
              event gear for everyday South Africans and local businesses across
              Gauteng and nationwide.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/search"
                className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-orange-50 transition"
              >
                Browse Listings
              </Link>
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 bg-black/20 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-black/30 transition"
              >
                List Equipment — It&apos;s Free
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
            How E-BOLEKA Works
          </h2>
          <p className="text-gray-500 text-center mt-2 max-w-xl mx-auto">
            Built for renters and vendors — simple, transparent, and secure.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {howItWorks.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-sm transition-shadow"
              >
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 text-base font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Company profile & statutory credentials */}
        <section className="max-w-4xl mx-auto px-4 pb-12">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white text-sm font-bold">
                E
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Company Profile & Statutory Credentials
                </h2>
                <p className="text-sm text-gray-500">Official business registration details</p>
              </div>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {companyDetails.map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                  <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gray-900">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contact & business enquiries */}
        <section className="max-w-4xl mx-auto px-4 pb-16">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Contact & Business Enquiries
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              For partnership, vendor onboarding, or general support enquiries.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Phone</p>
                <div className="mt-2 space-y-1">
                  <a
                    href="tel:+27680480446"
                    className="block text-sm font-medium text-gray-900 hover:text-orange-600 transition-colors"
                  >
                    068 048 0446
                  </a>
                  <a
                    href="tel:+27658967514"
                    className="block text-sm font-medium text-gray-900 hover:text-orange-600 transition-colors"
                  >
                    065 896 7514
                  </a>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Email</p>
                <a
                  href="mailto:nxumalolife23@gmail.com"
                  className="mt-2 block text-sm font-medium text-orange-600 hover:underline break-all"
                >
                  nxumalolife23@gmail.com
                </a>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-5 sm:col-span-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Address</p>
                <p className="mt-2 text-sm font-medium text-gray-900">
                  277 Magagula Heights, Katlehong, Ekurhuleni, Gauteng, 1431, South Africa
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShellClient>
  );
}
