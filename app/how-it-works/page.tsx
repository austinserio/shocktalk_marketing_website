import type { Metadata } from "next";
import {
  faCreditCard,
  faLocationDot,
  faRepeat,
  faUserPen,
} from "@fortawesome/free-solid-svg-icons";
import { FluidSection } from "@/components/fluid/FluidSection";
import {
  Actions,
  Block,
  Button,
  ClassicLayout,
  CtaBand,
  Feature,
  PhoneShot,
  Prose,
  Reveal,
  Section,
} from "@/components/ui";
import { fluidSection, image, place, text } from "@/lib/fluid";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "how it works",
  description:
    "Get connected with an Indigenous mental health provider in five steps, and see what’s new in the ShockTalk app.",
};

/*
  "New in the app" below the steps: client-facing app features from ShockTalk
  1.3.0 (claims checked against the app code at release 514341a). Update or
  retire these when the next release lands.
*/
const NEW_IN_APP = [
  {
    icon: faCreditCard,
    title: "Pay securely when you book",
    body: "When your provider takes payment through ShockTalk, you pay on a secure Stripe page to confirm your session. Every 1:1 relationship still starts with a free consultation.",
  },
  {
    icon: faRepeat,
    title: "Paid groups and weekly sessions",
    body: "Some groups and recurring sessions have a fee, and you see it before you join. Approve a card once, and remove it whenever you like.",
  },
  {
    icon: faLocationDot,
    title: "Providers who serve your state",
    body: "New sessions are booked only with providers who serve the state you live in. Sessions you’ve already booked stay on your schedule.",
  },
  {
    icon: faUserPen,
    title: "A clearer way to sign up",
    body: "Signup goes one clear step at a time, and you can add a short note about your roots.",
  },
];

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
    place(text("<pre><code>❋ Step 2: Create Your Free Account</code></pre>"), {
      desktop: { row: 6, col: 19, cols: 6, z: 6 },
      mobile: { row: 22, col: 1, cols: 8, z: 6 },
    }),
    place(text("<p class=\"sqsrte-small\">After downloading ShockTalk, create your free account. There’s no subscription or monthly fee.</p>"), {
      desktop: { row: 7, col: 19, cols: 6, rows: 2, z: 7 },
      mobile: { row: 23, col: 1, cols: 8, rows: 3, z: 7 },
    }),
    place(text("<pre><code>❋ Step 3: Find an Indigenous Mental Health Provider</code></pre>"), {
      desktop: { row: 10, col: 11, cols: 6, z: 6 },
      mobile: { row: 26, col: 1, cols: 8, z: 6 },
    }),
    place(text("<p class=\"sqsrte-small\">Once your account is set up, you’ll have access to the Indigenous providers in our network. Search by therapeutic specialty or tribal identity. Find a provider that accepts your insurance, offers a sliding scale, or fits within your budget.</p>"), {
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
  return (
    <>
      <FluidSection first data={section} />

      {/* What's new in the app: four short points, one per shipped feature.
          paddingTop sm: the steps section above already ends in empty rows. */}
      <Section inset height="small" paddingTop="sm" paddingBottom="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Prose>
              <p className="text-accent">new</p>
              <h2>What’s new in the app</h2>
            </Prose>
          </Block>
          {NEW_IN_APP.map((feature) => (
            <Block key={feature.title} span={6}>
              <Feature icon={feature.icon} title={feature.title}>
                <p>{feature.body}</p>
              </Feature>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* One spotlight: the live ocean on Android, with the app screen carrying it */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block span={5} flush="y">
            <Prose>
              <p className="text-accent">on android</p>
              <h3>The ocean, now in motion</h3>
              <p>
                A slow ocean video now moves behind ShockTalk’s glass screens.
                Prefer it still? Turn off Live background in your profile.
              </p>
              <p className="text-small">
                App screens on this page show sample data, not real members.
              </p>
            </Prose>
            <Actions>
              <Button href={site.playStoreUrl}>get it on google play</Button>
            </Actions>
          </Block>
          <Block span={7} flush="y">
            <Reveal>
              <PhoneShot
                bare
                src="/images/screens/android/home.png"
                alt="The ShockTalk home screen on Android, with glass panels over the ocean background"
                width={1080}
                height={2408}
              />
            </Reveal>
          </Block>
        </ClassicLayout>
      </Section>

      <CtaBand
        heading="Ready to meet your provider?"
        action={
          <Button href={site.appStoreUrl} size="large">
            download the app
          </Button>
        }
      />
    </>
  );
}
