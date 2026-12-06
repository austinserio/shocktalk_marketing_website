import type { Metadata } from "next";
import { FluidSection } from "@/components/fluid/FluidSection";
import { fluidSection, image, place, text } from "@/lib/fluid";

export const metadata: Metadata = {
  title: "how it works",
};

/*
  Written with the typed Fluid Engine builder (lib/fluid.ts) — a worked example
  for new pages. Columns are 1–24 on desktop and 1–8 on phones; rows are ≈29px
  at 1440px wide (24px on phones) and grow with their content.
*/
const section = fluidSection({
  height: "medium",
  // Squarespace keeps trailing empty rows on this section
  rows: { desktop: 20 },
  blocks: [
    place(image("/images/ios-profile-bio.png", "", { fit: "contain", pos: "center" }), {
      desktop: { row: 1, col: 3, cols: 6, rows: 19, z: 10, align: "center" },
      mobile: { row: 2, col: 1, cols: 8, rows: 6, z: 10, align: "center" },
    }),
    place(text("<h4>Wondering how ShockTalk works? Get connected with an Indigenous mental health provider in 5 easy steps!</h4>"), {
      desktop: { row: 2, col: 11, cols: 14, rows: 3, z: 4 },
      mobile: { row: 8, col: 1, cols: 8, rows: 7, z: 4 },
    }),
    place(text("<pre><code>❋ Step 1: Download + Install ShockTalk</code></pre>"), {
      desktop: { row: 6, col: 11, cols: 6, z: 5 },
      mobile: { row: 18, col: 1, cols: 8, z: 5 },
    }),
    place(text("<p class=\"sqsrte-small\">Get started by downloading and installing ShockTalk from the <a href=\"https://apps.apple.com/us/app/shocktalk/id6762379954\" target=\"_blank\">App Store</a> or <a href=\"https://play.google.com/store/apps/details?id=com.austinserio.shocktalkmobile&hl=en_US\" target=\"_blank\">Google Play</a>.</p>"), {
      desktop: { row: 7, col: 11, cols: 6, rows: 2, z: 6 },
      mobile: { row: 19, col: 1, cols: 8, rows: 3, z: 6 },
    }),
    place(text("<pre><code>❋ Step 2: Create an Account + Subscribe</code></pre>"), {
      desktop: { row: 6, col: 19, cols: 6, z: 6 },
      mobile: { row: 22, col: 1, cols: 8, z: 6 },
    }),
    place(text("<p class=\"sqsrte-small\">After downloading ShockTalk you’ll be prompted to create an account and subscribe to the platform.</p>"), {
      desktop: { row: 7, col: 19, cols: 6, rows: 2, z: 7 },
      mobile: { row: 23, col: 1, cols: 8, rows: 3, z: 7 },
    }),
    place(text("<pre><code>❋ Step 3: Find an Indigenous Mental Health Provider</code></pre>"), {
      desktop: { row: 10, col: 11, cols: 6, z: 6 },
      mobile: { row: 26, col: 1, cols: 8, z: 6 },
    }),
    place(text("<p class=\"sqsrte-small\">After subscribing to ShockTalk, you’ll gain access to the Indigenous providers in our network. Search by therapeutic specialty or tribal identity. Find a provider that accepts your insurance, offers a sliding scale, or fits within your budget.</p>"), {
      desktop: { row: 11, col: 11, cols: 6, rows: 3, z: 7 },
      mobile: { row: 27, col: 1, cols: 8, rows: 3, z: 7 },
    }),
    place(text("<pre><code>❋ Step 5: Confirm Your Provider</code></pre>"), {
      desktop: { row: 15, col: 11, cols: 6, z: 8 },
      mobile: { row: 30, col: 1, cols: 8, z: 8 },
    }),
    place(text("<p class=\"sqsrte-small\">After your initial introduction, you’ll be prompted to confirm or deny a match with your provider. After confirming your provider, you’re ready to book your first ShockTalk Session!</p>"), {
      desktop: { row: 16, col: 11, cols: 6, rows: 2, z: 9 },
      mobile: { row: 31, col: 1, cols: 8, rows: 3, z: 9 },
    }),
    place(text("<pre><code>❋ Step 4: Book a Free Introduction</code></pre>"), {
      desktop: { row: 10, col: 19, cols: 6, z: 7 },
      mobile: { row: 34, col: 1, cols: 8, z: 7 },
    }),
    place(text("<p class=\"sqsrte-small\">Once you identify the provider that best fits your needs, tap “book now” on the providers profile and schedule ready a free introduction appointment.</p>"), {
      desktop: { row: 11, col: 19, cols: 6, rows: 2, z: 8 },
      mobile: { row: 35, col: 1, cols: 8, rows: 3, z: 8 },
    }),
  ],
});

export default function HowItWorksPage() {
  return <FluidSection first data={section} />;
}
