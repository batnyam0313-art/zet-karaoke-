import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${SITE.name} collects, uses, and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="July 11, 2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            "When you make a reservation, subscribe to our newsletter, or contact us, we collect information such as your name, phone number, email address, and any special requests you provide.",
            "We also collect limited technical data — such as browser type and pages visited — through cookies to help us improve the website experience.",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "We use your information to confirm and manage reservations, respond to inquiries, send booking-related updates, and, where you've opted in, share promotions and event announcements.",
            "We do not sell your personal information to third parties.",
          ],
        },
        {
          heading: "3. Cookies",
          body: [
            `${SITE.name} uses cookies to remember your preferences and understand how visitors use our site. You can control cookie preferences through the consent banner or your browser settings.`,
          ],
        },
        {
          heading: "4. Data Sharing",
          body: [
            "We may share reservation details with trusted service providers who help us operate the venue (such as payment processors), strictly for the purpose of fulfilling your booking.",
          ],
        },
        {
          heading: "5. Data Retention & Security",
          body: [
            "We retain reservation records for accounting and legal purposes and apply reasonable technical safeguards to protect your data from unauthorized access.",
          ],
        },
        {
          heading: "6. Your Rights",
          body: [
            `You may request access to, correction of, or deletion of your personal data at any time by contacting us at ${SITE.email}.`,
          ],
        },
        {
          heading: "7. Contact Us",
          body: [
            `If you have questions about this Privacy Policy, please contact us at ${SITE.email} or ${SITE.phone}.`,
          ],
        },
      ]}
    />
  );
}
