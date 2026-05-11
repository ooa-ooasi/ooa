import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Seo } from "@/components/seo";

const sections = [
  {
    title: "Who We Are",
    content: `OO & Associates is a Certified Public Accounting (CPA) firm based in the Philippines. We operate this website at ooassociates.com to provide information about our professional services and to allow prospective and existing clients to contact us.

For questions about this policy, contact us at: admin@ooassociates.com | +632-8893-7216`,
  },
  {
    title: "What Information We Collect",
    content: `We may collect the following types of information:

Contact form data — When you submit an inquiry through our website, we collect your name, company name, email address, phone number, the service you are inquiring about, and the content of your message.

Usage data — With your consent, we collect anonymised information about how you interact with our website (pages visited, time spent, referral source) through Google Analytics.

Communication data — If you contact us through Facebook Messenger (via the chat widget on our site), messages are subject to Facebook's own privacy policy.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect solely to:

• Respond to your enquiries and provide the professional services you have requested.
• Improve the performance and content of our website based on anonymised analytics.
• Communicate with you about your engagement with our firm.

We do not sell, trade, or rent your personal information to third parties. We do not use your data for automated profiling or decision-making.`,
  },
  {
    title: "Cookies & Tracking Technologies",
    content: `Our website uses cookies and similar tracking technologies. We operate Google Analytics in consent mode — no analytics data is collected until you explicitly accept cookies via our consent banner.

Essential cookies — Always active. These are necessary for the website to function and cannot be switched off.

Analytics cookies (Google Analytics) — Only active after your consent. These help us understand visitor behaviour in aggregate, anonymised form. You can opt out at any time by clicking "Decline" in the cookie banner or by clearing your browser's local storage.

Functional cookies (Facebook Chat) — Only active after your consent. These enable the Messenger chat widget. Facebook's use of data is governed by Meta's Data Policy at facebook.com/policy.php.`,
  },
  {
    title: "Data Retention",
    content: `Contact form submissions are retained only as long as necessary to fulfil the purpose for which they were submitted (i.e., responding to your inquiry) or as required by applicable law and our professional obligations as a CPA firm under Philippine regulations.

Analytics data retained by Google is subject to Google Analytics' own data retention settings, which we have set to the minimum available period.`,
  },
  {
    title: "Data Security",
    content: `We take the security of your personal information seriously. Our website is served over HTTPS (encrypted connection). Contact form data is transmitted securely. We restrict access to personal data to only those within our firm who need it to respond to your inquiry.

As a CPA firm, we are bound by professional secrecy obligations under the Philippine Accountancy Act (Republic Act No. 9298) and adhere to strict data confidentiality standards.`,
  },
  {
    title: "Your Rights",
    content: `Under the Philippines Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules, you have the right to:

• Be informed about how your personal data is processed.
• Access a copy of your personal data held by us.
• Correct inaccurate or incomplete personal data.
• Object to the processing of your personal data.
• Erasure or blocking of your personal data under certain conditions.
• Data portability, where technically feasible.

To exercise any of these rights, please contact our Data Protection Officer at: admin@ooassociates.com`,
  },
  {
    title: "Third-Party Services",
    content: `Our website integrates the following third-party services, each governed by their own privacy policies:

• Google Analytics — analytics.google.com/policies/privacy
• Google Fonts — policies.google.com/privacy
• Meta (Facebook) Messenger — facebook.com/policy.php

We encourage you to review their respective policies.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date below. We encourage you to review this page periodically. Continued use of our website after any changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "Contact Us",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please contact us:

OO & Associates
Certified Public Accountants
Phone: +632-8893-7216
Email: admin@ooassociates.com
Office Hours: Monday – Saturday, 08:00 – 17:00 (PHT)`,
  },
];

export function Privacy() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <Seo
        title="Privacy Policy"
        description="Read the OO & Associates privacy policy. We explain how we collect, use, and protect your personal data in accordance with the Philippines Data Privacy Act of 2012."
        path="/privacy"
      />
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last updated: <time dateTime="2026-05-05">May 5, 2026</time>
          </p>
          <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl text-sm text-muted-foreground leading-relaxed">
            OO & Associates is committed to protecting your personal information and your right to privacy. This policy explains what data we collect, why we collect it, and how we handle it — in plain language.
          </div>
        </motion.div>

        <div className="space-y-10">
          {sections.map((section, i) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              data-testid={`privacy-section-${i}`}
            >
              <h2 className="text-xl font-semibold mb-3 text-foreground">
                {i + 1}. {section.title}
              </h2>
              <div className="text-muted-foreground leading-relaxed whitespace-pre-line text-[0.95rem]">
                {section.content}
              </div>
              {i < sections.length - 1 && (
                <div className="mt-10 border-t border-border" />
              )}
            </motion.section>
          ))}
        </div>

      </div>
    </main>
  );
}
