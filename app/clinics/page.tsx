import type { Metadata } from "next";
import {
  faBuilding,
  faClipboardList,
  faFileCircleCheck,
  faPeopleGroup,
} from "@fortawesome/free-solid-svg-icons";
import {
  Actions,
  Block,
  Button,
  ClassicLayout,
  CtaBand,
  Feature,
  Heading,
  MacbookFrame,
  PortalPreview,
  Prose,
  Reveal,
  Section,
  Spacer,
  WindowFrame,
} from "@/components/ui";
import { site } from "@/lib/site";

/*
  Built for the ShockTalk 1.2.0 release. Linked from the "how it works" menu
  (for clinics & tribal nations): written for clinics and for tribal nations'
  health and wellness programs that run groups for their members.
*/
export const metadata: Metadata = {
  title: "For Clinics & Tribal Nations",
  description:
    "Bring your clinic or tribal nation's programs to ShockTalk: add your branding, manage group sessions and surveys, and welcome members to the groups you run.",
};

const FEATURES = [
  {
    icon: faBuilding,
    title: "Your name, your brand",
    body: "Add your clinic’s or nation’s logo so members recognize you when they find your groups.",
  },
  {
    icon: faPeopleGroup,
    title: "Group sessions in one place",
    body: "Facilitators edit and manage their group sessions from the portal, and co-facilitators can help run them.",
  },
  {
    icon: faClipboardList,
    title: "Surveys you build yourself",
    body: "Create intake and feedback surveys, then read the responses by summary, by question or by person.",
  },
  {
    icon: faFileCircleCheck,
    title: "No repeat paperwork",
    body: "Bring in intake answers people already gave you, so returning members don’t fill out the same form twice.",
  },
];

export default function ClinicsPage() {
  return (
    <>
      {/* Hero: one short message, then the portal on a laptop doing the talking */}
      <Section first inset height="auto" paddingTop="md" paddingBottom="sm">
        <ClassicLayout width="narrow">
          <Block flush="y" className="text-center">
            <Prose>
              <p className="text-accent">for clinics &amp; tribal nations</p>
              <h2>Run your groups on ShockTalk</h2>
              <p className="text-large">
                Less time on admin, more time with your community.
              </p>
            </Prose>
            <Actions>
              <Button href={site.providerPortalUrl} size="large">
                open the provider portal
              </Button>
            </Actions>
          </Block>
        </ClassicLayout>
        <Spacer />
        <ClassicLayout width="medium">
          <Block flush="y">
            <Reveal>
              <MacbookFrame
                priority
                label="Illustration of the ShockTalk provider portal overview on a laptop"
              >
                <PortalPreview view="overview" />
              </MacbookFrame>
            </Reveal>
          </Block>
        </ClassicLayout>
      </Section>

      {/* What clinics and tribal nations get: four short points with room to breathe */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block flush="top">
            <Heading level={2}>Built for the way you run your programs</Heading>
          </Block>
          {FEATURES.map((feature) => (
            <Block key={feature.title} span={6}>
              <Feature icon={feature.icon} title={feature.title}>
                <p>{feature.body}</p>
              </Feature>
            </Block>
          ))}
        </ClassicLayout>
      </Section>

      {/* One spotlight: the newest thing clinics and tribal nations can do */}
      <Section inset height="small" padding="md">
        <ClassicLayout width="medium">
          <Block span={5} flush="y">
            <Prose>
              <p className="text-accent">new</p>
              <h3>Returning members start where they left off</h3>
              <p>
                If people already filled out your intake form elsewhere, bring
                those answers in as approved. When a member signs up with the
                same email, their intake is ready, so they aren’t asked to fill
                it out again.
              </p>
              <p className="text-small">
                Portal previews on this page are illustrations, not real member
                data.
              </p>
            </Prose>
          </Block>
          <Block span={7} flush="y">
            <Reveal>
              <WindowFrame label="Illustration of an imported intake response marked pre-approved">
                <PortalPreview view="intake" />
              </WindowFrame>
            </Reveal>
          </Block>
        </ClassicLayout>
      </Section>

      <CtaBand
        heading="Ready to bring your clinic or tribal nation to ShockTalk?"
        action={
          <Button href={site.providerPortalUrl} size="large">
            get started
          </Button>
        }
      />
    </>
  );
}
