import type { Metadata } from "next";
import AppShellClient from "@/src/components/layout/AppShellClient";

export const metadata: Metadata = {
  title: "Terms of Service & Privacy Policy | E-BOLEKA",
  description:
    "Read the Terms of Service and POPIA-compliant Privacy Policy for E-BOLEKA (Pty) Ltd, South Africa's peer-to-peer equipment rental and resale marketplace.",
  openGraph: {
    title: "Terms of Service & Privacy Policy | E-BOLEKA",
    description:
      "Terms of Service and POPIA-compliant Privacy Policy for E-BOLEKA (Pty) Ltd.",
    type: "website",
    locale: "en_ZA",
    siteName: "E-BOLEKA",
    url: "https://eboleka.co.za/legal",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "E-BOLEKA Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service & Privacy Policy | E-BOLEKA",
    description:
      "Terms of Service and POPIA-compliant Privacy Policy for E-BOLEKA (Pty) Ltd.",
    images: ["/logo.png"],
  },
  alternates: { canonical: "https://eboleka.co.za/legal" },
  robots: { index: true, follow: true },
};

function Section({
  number,
  title,
  children,
}: {
  number?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-4">
        {number && (
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white text-sm font-bold shrink-0">
            {number}
          </span>
        )}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h2>
      </div>
      <div className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm sm:text-base font-semibold text-gray-900 pt-1">{children}</h3>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function LegalPage() {
  return (
    <AppShellClient>
      <div className="min-h-screen bg-gray-50">
        {/* Sticky anchor navigation */}
        <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="#terms"
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors"
            >
              Part 1: Terms of Service
            </a>
            <a
              href="#privacy"
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors"
            >
              Part 2: Privacy Policy (POPIA)
            </a>
            <span className="ml-auto inline-flex items-center px-2.5 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold">
              Last Updated: November 2026
            </span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
          {/* Header */}
          <div className="text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold mb-3">
              Legal
            </span>
            <h1 className="text-3xl font-bold text-gray-900">
              Terms of Service & Privacy Policy
            </h1>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">
              The legal terms governing your use of eboleka.co.za, operated by
              E-BOLEKA (Pty) Ltd.
            </p>
          </div>

          {/* Part 1: Terms of Service */}
          <div id="terms" className="scroll-mt-28 space-y-6">
            {/* Part 1 heading */}
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold">
                Part 1
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                Terms of Service
              </h2>
              <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
            </div>

            <Section number="1" title="Platform Role & Entity Details">
              <p>
                E-BOLEKA (Pty) Ltd (CIPC Registration No. 2026/157907/07), with its physical
                address at 277 Magagula Heights, Katlehong, Ekurhuleni, Gauteng, 1431, South
                Africa, operates an online peer-to-peer and commercial equipment rental and
                resale marketplace at eboleka.co.za, connecting equipment owners and vendors
                with renters and buyers.
              </p>
              <p>
                E-BOLEKA provides the technology platform that facilitates these
                transactions. Except where E-BOLEKA itself is the vendor, the underlying
                rental or sale agreement is entered into directly between the vendor and the
                renter or buyer, and E-BOLEKA acts as a payment collection and settlement
                agent on the vendor&apos;s behalf.
              </p>
            </Section>

            <Section number="2" title="Booking Deposits, Escrow Hold & Payouts">
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <p className="font-semibold text-orange-700">
                  Booking Deposit & Refund Guarantee
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>
                    <strong>Deposit hold to secure booking:</strong> When a renter books
                    equipment, E-BOLEKA collects and holds the booking deposit/payment via
                    our secure payment gateway (Payfast) to confirm and lock in the
                    reservation.
                  </li>
                  <li>
                    <strong>Release to vendor on delivery day:</strong> Funds held for the
                    booking are only released to the vendor on the scheduled
                    delivery/handover day, once delivery or handover is confirmed.
                  </li>
                  <li>
                    <strong>48-hour cancellation refund:</strong> If a renter cancels their
                    booking at least 48 hours before the scheduled rental start/delivery
                    time, they receive a full refund of their deposit.
                  </li>
                  <li>
                    <strong>Vendor no-show / failure to deliver refund:</strong> If the
                    vendor fails to show up, fails to deliver the equipment as agreed, or
                    cancels the booking, the renter receives a 100% refund of their deposit.
                  </li>
                </ul>
              </div>
              <p>
                All funds are held and settled in South African Rand through Payfast. Payouts
                to vendors are processed to the bank account on file once the relevant
                release condition above is met.
              </p>
            </Section>

            <Section number="3" title="Vendor Fees & Commissions">
              <p>
                Listing items on eboleka.co.za is free, with zero upfront subscription fees.
                E-BOLEKA deducts a 6% platform commission on completed, paid bookings. The
                commission is calculated on the total booking value and is deducted from the
                amount released to the vendor; renters are not charged any additional
                platform fee for this service.
              </p>
            </Section>

            <Section number="4" title="Renter & Vendor Responsibilities">
              <SubHeading>Vendors warrant that:</SubHeading>
              <Bullets
                items={[
                  "Listed tools, machinery, electronics, and event gear are safe, functional, and accurately described in the listing.",
                  "They are authorised to rent or sell the listed equipment and that it is free of undisclosed encumbrances.",
                  "They will honour confirmed bookings and deliver or hand over the equipment as agreed.",
                ]}
              />
              <SubHeading>Renters agree to:</SubHeading>
              <Bullets
                items={[
                  "Use rented equipment responsibly and only for its intended purpose.",
                  "Return items on time and in the same condition received (fair wear and tear excepted).",
                  "Communicate with vendors via the platform's built-in messaging system.",
                  "Pay for the booking and any agreed late fees or damage charges.",
                ]}
              />
            </Section>

            <Section number="5" title="Disputes, Limitation of Liability & Governing Law">
              <p>
                E-BOLEKA will use reasonable efforts to assist with disputes between renters
                and vendors, including the deposit and refund protections described above.
                To the maximum extent permitted by law, E-BOLEKA&apos;s total liability
                arising out of or in connection with the platform is limited to the platform
                commission actually received by E-BOLEKA on the relevant transaction.
              </p>
              <p>
                These Terms are drafted with reference to the Electronic Communications and
                Transactions Act, 25 of 2002 (ECT Act) and the Consumer Protection Act, 68 of
                2008 (CPA), and are governed by the laws of the Republic of South Africa.
              </p>
            </Section>
          </div>

          {/* Part 2: Privacy Policy (POPIA) */}
          <div id="privacy" className="scroll-mt-28 space-y-6 pt-4">
            {/* Part 2 heading */}
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                Part 2
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                Privacy Policy (POPIA)
              </h2>
              <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
            </div>

            <Section number="1" title="Responsible Party & Information Officer">
              <p>
                <strong>Responsible Party:</strong> E-BOLEKA (Pty) Ltd (2026/157907/07), 277
                Magagula Heights, Katlehong, Ekurhuleni, Gauteng, 1431, South Africa.
              </p>
              <p>
                <strong>Information Officer:</strong> Mfanelo Life Nxumalo (Managing
                Director) — Contact: nxumalolife23@gmail.com | 068 048 0446 / 065 896 7514.
              </p>
            </Section>

            <Section number="2" title="Personal Information We Collect">
              <SubHeading>Account & Identity Data</SubHeading>
              <Bullets
                items={[
                  "Name, email address, phone number, and verification details via Clerk authentication.",
                ]}
              />
              <SubHeading>Listing, Booking & Messaging Data</SubHeading>
              <Bullets
                items={[
                  "Equipment listings, photos, rental dates, delivery locations, and in-app chat messages between renters and vendors.",
                ]}
              />
              <SubHeading>Payment & Transaction Data</SubHeading>
              <Bullets
                items={[
                  "Processed securely via Payfast; E-BOLEKA does not store raw credit or debit card numbers.",
                ]}
              />
              <SubHeading>Technical & Usage Data</SubHeading>
              <Bullets
                items={[
                  "IP address, device and browser type, and analytics/cookies data.",
                ]}
              />
            </Section>

            <Section number="3" title="Purpose & Lawful Basis for Processing">
              <Bullets
                items={[
                  "Facilitating rentals, sales, deposit holds, and payouts.",
                  "Providing customer support and resolving disputes.",
                  "Preventing fraud and protecting platform security.",
                  "Complying with South African tax and statutory obligations.",
                ]}
              />
            </Section>

            <Section number="4" title="Third-Party Operators & Infrastructure">
              <p>The following service providers act as operators under POPIA:</p>
              <Bullets
                items={[
                  "Clerk — authentication.",
                  "Payfast — payment processing.",
                  "Neon / PostgreSQL — database hosting.",
                  "Cloudflare R2 — media storage.",
                  "Resend — transactional emails.",
                  "Vercel — web hosting.",
                ]}
              />
            </Section>

            <Section number="5" title="Data Retention, Security & Data Subject Rights">
              <p>
                We retain personal information only as long as necessary to provide the
                platform and comply with legal obligations. We safeguard information with
                encryption in transit and at rest and role-based access controls.
              </p>
              <p>Under POPIA you have the right to:</p>
              <Bullets
                items={[
                  "Access, correct, or delete your personal information.",
                  "Object to processing and withdraw consent.",
                  "Lodge a complaint with the Information Regulator (South Africa).",
                ]}
              />
              <p>
                Information Regulator: inforeg.org.za / POPIAComplaints@inforeg.org.za.
              </p>
            </Section>
          </div>
        </div>
      </div>
    </AppShellClient>
  );
}
