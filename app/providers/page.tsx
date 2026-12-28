import type { Metadata } from "next";
import {
  faBuilding,
  faCalendarCheck,
  faCircleCheck,
  faFileSignature,
  faHandHoldingDollar,
  faMobileScreen,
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
  PortalPreview,
  Prose,
  Reveal,
  Section,
  Spacer,
  WindowFrame,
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

const TOOLS = [
  {
    icon: faMobileScreen,
    title: "Your clients, on your phone",
    body: "Sign in to the ShockTalk app as a provider to keep up with your inbox and notifications between sessions.",
  },
  {
    icon: faPeopleGroup,
    title: "Run your groups your way",
    body: "Host peer support groups, choose when each session opens for sign-up and see who is coming. Co-facilitators can help manage them too.",
  },
  {
    icon: faBuilding,
    title: "Bring your whole clinic",
    body: "Clinic admins can invite providers, add the clinic’s logo and build intake and feedback surveys.",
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

      {/* Tools: what providers get in the app and portal */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Heading level={2}>Tools for your practice</Heading>
          </Block>
          {TOOLS.map((tool) => (
            <Block key={tool.title} span={4}>
              <Feature icon={tool.icon} title={tool.title}>
                <p>{tool.body}</p>
              </Feature>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* One spotlight: recurring 1:1 series in the portal (new in 1.2.5) */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block span={5} flush="y">
            <Prose>
              <p className="text-accent">new</p>
              <h3>Put clients on a regular schedule</h3>
              <p>
                Set up weekly, every-other-week or monthly sessions with a
                client from the portal. Move one session when life happens, and
                the rest of the series stays put.
              </p>
              <p className="text-small">
                The portal preview is an illustration, not real client data.
              </p>
            </Prose>
          </Block>
          <Block span={7} flush="y">
            <Reveal>
              <WindowFrame label="Illustration of a weekly recurring series in the provider portal, with one session rescheduled">
                <PortalPreview view="series" />
              </WindowFrame>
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
