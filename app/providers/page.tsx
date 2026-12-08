import type { Metadata } from "next";
import {
  faCalendarCheck,
  faFileSignature,
  faUserCheck,
} from "@fortawesome/free-solid-svg-icons";
import {
  Accordion,
  Actions,
  Block,
  Button,
  ClassicLayout,
  CtaBand,
  Feature,
  Heading,
  PhoneShot,
  Prose,
  Reveal,
  Section,
  Spacer,
} from "@/components/ui";
import { site } from "@/lib/site";

/*
  Linked from the "how it works" menu (for providers). First written by an agent
  as a test of the design system (see AGENTS.md): confirm the joining steps, the
  states served and the payment details are accurate whenever they change.
*/
export const metadata: Metadata = {
  title: "For Providers",
  description:
    "Join the ShockTalk provider network and offer culturally grounded telemental health care to Indigenous clients.",
};

const STEPS = [
  {
    icon: faFileSignature,
    title: "Apply",
    body: "Tell us about your practice, your licensure and the communities you serve. The application takes about ten minutes.",
  },
  {
    icon: faUserCheck,
    title: "Credential review",
    body: "Our team verifies your license and credentials and sets up a short welcome call to get to know you.",
  },
  {
    icon: faCalendarCheck,
    title: "Start seeing clients",
    body: "Build your profile, set your availability and rates, and clients can book a free introduction with you in the app.",
  },
];

const FAQ = [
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
];

export default function ProvidersPage() {
  return (
    <>
      {/* Hero: one short message, then the app doing the talking */}
      <Section first inset height="auto" paddingTop="md" paddingBottom="sm">
        <ClassicLayout width="narrow">
          <Block flush="y" className="text-center">
            <Prose>
              <p className="text-accent">for providers</p>
              <h2>Join the ShockTalk provider network</h2>
              <p className="text-large">
                Offer culturally grounded care to Indigenous clients who are
                looking for a provider like you.
              </p>
            </Prose>
            <Actions>
              <Button href={site.providerPortalUrl} size="large">
                apply now
              </Button>
            </Actions>
          </Block>
        </ClassicLayout>
        <Spacer />
        <ClassicLayout width="medium">
          <Block flush="y">
            <Reveal>
              <PhoneShot
                priority
                src="/images/ios-profile-bio.png"
                alt="A provider profile in the ShockTalk iOS app"
                width={1203}
                height={2484}
              />
            </Reveal>
          </Block>
        </ClassicLayout>
      </Section>

      {/* How to join: three steps, each with an icon */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Heading level={2}>How to join</Heading>
          </Block>
          {STEPS.map((step) => (
            <Block key={step.title} span={4}>
              <Feature icon={step.icon} title={step.title}>
                <p>{step.body}</p>
              </Feature>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* FAQ: the heading and a way to reach us beside the questions */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block span={5} flush="y">
            <Prose>
              <h2>Questions</h2>
              <p>
                Anything else? Write to us at{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </Prose>
          </Block>
          <Block span={7} flush="y">
            <Accordion items={FAQ} />
          </Block>
        </ClassicLayout>
      </Section>

      <CtaBand
        heading="Ready to grow your practice with us?"
        action={
          <Button href={site.providerPortalUrl} size="large">
            apply now
          </Button>
        }
      />
    </>
  );
}
