import type { Metadata } from "next";
import {
  BackgroundImage,
  Block,
  Button,
  ClassicLayout,
  Heading,
  Prose,
  Section,
} from "@/components/ui";
import { site } from "@/lib/site";

/*
  DRAFT — built by an agent for the ShockTalk 1.2.0 release. Unlinked and
  noindex until a person has reviewed the copy (see app/providers).
*/
export const metadata: Metadata = {
  title: "For Clinics",
  description:
    "Set up your clinic on ShockTalk: add your branding, manage group sessions and surveys, and welcome members to the groups you run.",
  robots: { index: false, follow: false },
};

const FEATURES = [
  {
    title: "Your clinic, your branding",
    body: "Upload your clinic's logo so members see your name and look when they find your groups.",
  },
  {
    title: "Group sessions, managed in one place",
    body: "Facilitators can edit and manage their group sessions from the provider portal, and co-facilitators can help run them.",
  },
  {
    title: "Surveys you build yourself",
    body: "Create intake and feedback surveys for your groups, then review the responses by summary, by question or by person.",
  },
  {
    title: "No repeat paperwork for returning members",
    body: "If people already filled out your intake form elsewhere, you can bring those answers in as already approved. When a member signs up with the same email, their intake is ready, so they aren't asked to fill it out again.",
  },
];

export default function ClinicsPage() {
  return (
    <>
      {/* Hero */}
      <Section first inset height="medium">
        <ClassicLayout>
          <Block flush="y">
            <Prose>
              <h2>Run your groups on ShockTalk</h2>
              <p className="text-large">
                Culturally tailored care works best when your team can spend
                less time on admin.
              </p>
              <p>
                The ShockTalk provider portal gives clinics one place to manage
                group sessions, surveys and intake, so your members can get
                started without repeating themselves.
              </p>
            </Prose>
          </Block>
          <Block flush="top">
            <div data-reveal="slide">
              <Button href={site.providerPortalUrl} size="large">
                open the provider portal
              </Button>
            </div>
          </Block>
        </ClassicLayout>
      </Section>

      {/* Features */}
      <Section inset height="small">
        <ClassicLayout>
          <Block flush="top">
            <Heading level={2}>What your clinic can do</Heading>
          </Block>
          {FEATURES.map((feature) => (
            <Block key={feature.title} span={6}>
              <Prose>
                <h4>{feature.title}</h4>
                <p>{feature.body}</p>
              </Prose>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* Closing call to action */}
      <Section
        inset
        height="small"
        background={<BackgroundImage src="/images/bg3.png" />}
      >
        <ClassicLayout width="medium">
          <Block span={7} flush="y">
            <Heading level={2}>Ready to bring your clinic to ShockTalk?</Heading>
          </Block>
          <Block span={5} flush="y" className="text-center">
            <div data-reveal="slide">
              <Button href={site.providerPortalUrl} size="large">
                get started
              </Button>
            </div>
          </Block>
        </ClassicLayout>
      </Section>
    </>
  );
}
