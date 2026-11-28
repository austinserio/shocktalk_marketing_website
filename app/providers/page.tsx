import type { Metadata } from "next";
import { FluidSection } from "@/components/fluid/FluidSection";
import {
  BackgroundImage,
  Block,
  Button,
  ClassicLayout,
  Heading,
  ImageCard,
  Prose,
  Section,
} from "@/components/ui";
import { accordion, fluidSection, place, text } from "@/lib/fluid";
import { site } from "@/lib/site";

/*
  DRAFT — written by an agent as a test of the design system (see AGENTS.md).
  The copy is placeholder: details such as insurance, payments and rates are
  unverified. Review the text before linking this page or removing noindex.
*/
export const metadata: Metadata = {
  title: "For Providers",
  description:
    "Join the ShockTalk provider network and offer culturally grounded telemental health care to Indigenous clients.",
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    title: "Step 1: Apply",
    body: "Tell us about your practice, your licensure and the communities you serve. The application takes about ten minutes.",
  },
  {
    title: "Step 2: Credential review",
    body: "Our team verifies your license and credentials and sets up a short welcome call to get to know you.",
  },
  {
    title: "Step 3: Start seeing clients",
    body: "Build your profile, set your availability and rates, and clients can book a free introduction with you in the app.",
  },
];

const faq = fluidSection({
  height: "small",
  blocks: [
    place(
      text(
        `<h2>Questions</h2><p>Anything else? Write to us at <a href="mailto:${site.email}">${site.email}</a>.</p>`,
      ),
      {
        desktop: { row: 1, col: 1, cols: 9, rows: 4 },
        mobile: { row: 1, col: 1, cols: 8, rows: 5 },
      },
    ),
    place(
      accordion([
        {
          q: "Who can join the provider network?",
          a: "<p>Licensed mental health clinicians who are Indigenous, including psychologists, counselors, social workers and marriage and family therapists.</p>",
        },
        {
          q: "Which states do you serve?",
          a: "<p>Providers are currently available in New York State, and we are expanding. Apply wherever you are licensed and we will reach out as your state opens.</p>",
        },
        {
          q: "How do I get paid?",
          a: "<p>You set your own rates, and can accept insurance or offer a sliding scale. Payments for sessions booked through ShockTalk are deposited to you directly.</p>",
        },
      ]),
      {
        desktop: { row: 1, col: 12, cols: 13, rows: 8 },
        mobile: { row: 6, col: 1, cols: 8, rows: 9 },
      },
    ),
  ],
});

export default function ProvidersPage() {
  return (
    <>
      {/* Hero: app screenshot card */}
      <Section first inset height="medium">
        <ClassicLayout>
          <Block flush="y">
            <ImageCard
              priority
              image={{
                src: "/images/ios-profile-bio.png",
                alt: "A provider profile in the ShockTalk iOS app",
                width: 1203,
                height: 2484,
              }}
              title="Join the ShockTalk provider network"
              action={<Button href={site.providerPortalUrl}>apply now</Button>}
            >
              <p className="text-large">
                Offer culturally grounded care to Indigenous clients who are
                looking for a provider like you.
              </p>
              <p>
                ShockTalk connects Indigenous mental health clinicians with
                Native clients through secure video sessions, on your schedule.
              </p>
            </ImageCard>
          </Block>
        </ClassicLayout>
      </Section>

      {/* How to join: three steps */}
      <Section inset height="small">
        <ClassicLayout>
          <Block flush="top">
            <Heading level={2}>How to join</Heading>
          </Block>
          {STEPS.map((step) => (
            <Block key={step.title} span={4}>
              <Prose>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </Prose>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* FAQ */}
      <FluidSection data={faq} />

      {/* Closing call to action */}
      <Section
        inset
        height="small"
        background={<BackgroundImage src="/images/bg3.png" />}
      >
        <ClassicLayout width="medium">
          <Block span={7} flush="y">
            <Heading level={2}>Ready to grow your practice with us?</Heading>
          </Block>
          <Block span={5} flush="y" className="text-center">
            <div data-reveal="slide">
              <Button href={site.providerPortalUrl} size="large">
                apply now
              </Button>
            </div>
          </Block>
        </ClassicLayout>
      </Section>
    </>
  );
}
