import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms and conditions governing reservations and use of ${SITE.name}.`,
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="July 11, 2026"
      sections={[
        {
          heading: "1. Reservations",
          body: [
            "Reservations made through our website are requests and are confirmed once our reservations team contacts you. A valid phone number and email are required to complete a booking.",
            "VIP Rooms and Luxury Suites require a minimum spend, as outlined in our FAQ, which can be used toward food and beverage.",
          ],
        },
        {
          heading: "2. Cancellations & No-Shows",
          body: [
            "Reservations may be cancelled free of charge up to 24 hours in advance. Cancellations within 24 hours or no-shows may be charged 50% of the applicable minimum spend.",
          ],
        },
        {
          heading: "3. Age Policy",
          body: [
            "Guests must be 18 years or older after 9:00 PM. Management reserves the right to request valid identification.",
          ],
        },
        {
          heading: "4. Conduct",
          body: [
            `${SITE.name} reserves the right to refuse service or end a reservation early for behavior that endangers staff, other guests, or the property, without refund.`,
          ],
        },
        {
          heading: "5. Outside Food & Beverage",
          body: [
            "Outside food and drinks are not permitted, with the exception of pre-arranged celebration cakes.",
          ],
        },
        {
          heading: "6. Liability",
          body: [
            `${SITE.name} is not liable for personal items lost or damaged on the premises. Guests are responsible for any damage caused to rooms or equipment during their reservation.`,
          ],
        },
        {
          heading: "7. Changes to These Terms",
          body: [
            "We may update these Terms of Service from time to time. Continued use of our services after changes constitutes acceptance of the updated terms.",
          ],
        },
        {
          heading: "8. Contact",
          body: [`Questions about these terms can be directed to ${SITE.email}.`],
        },
      ]}
    />
  );
}
