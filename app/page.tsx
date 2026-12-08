import {
  BackgroundVideo,
  Block,
  Button,
  ClassicLayout,
  ImageCard,
  Section,
} from "@/components/ui";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <Section first inset height="medium" background={<BackgroundVideo />}>
      <ClassicLayout>
        <Block flush="y">
          <ImageCard
            priority
            image={{
              src: "/images/ios-home.png",
              alt: "ShockTalk iOS home screen",
              width: 1203,
              height: 2484,
            }}
            title="Welcome to ShockTalk.io"
            action={
              <Button href={site.appStoreUrl}>access the platform</Button>
            }
          >
            <p className="text-large">
              ShockTalk is a culturally tailored telemental health platform for
              Indigenous peoples.
            </p>
            <p>
              We’re glad you found us! ShockTalk is live on the{" "}
              <a href={site.appStoreUrl}>App Store</a> and{" "}
              <a href={site.playStoreUrl}>Google Play</a>. Providers now
              available in New York State.
            </p>
            <p>
              ShockTalk is now free to join: no subscription, no monthly fee.
              Meet one-to-one with an Indigenous provider, or join a peer
              support group and sign up for the sessions that fit your week.
            </p>
          </ImageCard>
        </Block>
      </ClassicLayout>
    </Section>
  );
}
