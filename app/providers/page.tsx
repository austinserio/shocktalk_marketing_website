import type { Metadata } from "next";
import {
  faCalendarCheck,
  faCircleCheck,
  faClipboardList,
  faFileSignature,
  faHandHoldingDollar,
  faHandshake,
  faListCheck,
  faPeopleGroup,
  faSliders,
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
  Add a welcome call to step 2 once it is a formal part of onboarding.
*/
export const metadata: Metadata = {
  title: "For Providers",
  description:
    "Join the ShockTalk provider network and offer culturally grounded telemental health care to Indigenous clients.",
};

const REASONS = [
  {
    icon: faSliders,
    title: "Your caseload, your call",
    body: "See as many or as few clients as you like. There are no minimums.",
  },
  {
    icon: faHandHoldingDollar,
    title: "Keep 100% of your fees",
    body: "You set your rates and keep every dollar of your session fees.",
  },
  {
    icon: faCircleCheck,
    title: "Free to use",
    body: "ShockTalk costs providers nothing. No subscription, no platform fee.",
  },
];

/*
  Groups and events: each line matches what the provider portal does today
  (provider_portal/src/pages/groups and /events in the app repo). Event tickets
  and payouts exist in the portal but are left out on purpose: no prices or
  payment claims on the site (asset-kit/do-not-post.md).
*/
const GROUPS = [
  {
    icon: faPeopleGroup,
    title: "Create a group and its sessions",
    body: "Set when your group meets and how people join. For a one-time gathering, create a community event instead.",
  },
  {
    icon: faListCheck,
    title: "See who signed up",
    body: "Check your roster and event registrations, review applications and take attendance at each session.",
  },
  {
    icon: faHandshake,
    title: "Bring in a co-facilitator",
    body: "Invite another provider from your clinic to help you run the group.",
  },
  {
    icon: faClipboardList,
    title: "Send a survey",
    body: "Ask a few questions before people join, and send a survey after each session or event.",
  },
];

const STEPS = [
  {
    icon: faFileSignature,
    title: "Apply",
    body: "Tell us about your practice, your training or licensure and the communities you serve. Plan on about 30 minutes to finish the application.",
  },
  {
    icon: faUserCheck,
    title: "Credential review",
    body: "Our team reviews your application and credentials, and verifies licenses for clinicians.",
  },
  {
    icon: faCalendarCheck,
    title: "Start seeing clients",
    body: "Build your profile, set your availability and rates, and clients can book a free consultation with you in the app.",
  },
];

const FAQ = [
  {
    q: "Who can join the provider network?",
    a: "<p>Indigenous clinicians, peer supporters, traditional healers and Elders. Clinicians are licensed mental health professionals, including psychologists, counselors, social workers and marriage and family therapists.</p>",
  },
  {
    q: "Do clients pay for the first meeting?",
    a: "<p>No. Every 1:1 relationship starts with a free consultation, so you and the client can see whether it is a good fit.</p>",
  },
  {
    q: "Is there a minimum caseload?",
    a: "<p>No. You choose how many clients you see, and you can change that whenever you like.</p>",
  },
  {
    q: "Do I need to be in New York?",
    a: "<p>No. We started in New York State, and we welcome providers licensed in other states too. Apply wherever you practice.</p>",
  },
  {
    q: "How do I get paid?",
    a: "<p>You set your own rates and keep 100% of your session fees. You can accept insurance or offer a sliding scale, and ShockTalk is free for providers to use.</p>",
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

      {/* Why join: the three things providers ask about first */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Heading level={2}>Built around your practice</Heading>
          </Block>
          {REASONS.map((reason) => (
            <Block key={reason.title} span={4}>
              <Feature icon={reason.icon} title={reason.title}>
                <p>{reason.body}</p>
              </Feature>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* Groups and events: what the provider portal does for them today */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Heading level={2}>Run peer support groups and events</Heading>
          </Block>
          {GROUPS.map((item) => (
            <Block key={item.title} span={6}>
              <Feature icon={item.icon} title={item.title}>
                <p>{item.body}</p>
              </Feature>
            </Block>
          ))}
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
