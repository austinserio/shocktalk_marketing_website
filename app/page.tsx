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
              We’re glad you found us! ShockTalk is live on the App Store.
              Providers now available in New York State.
            </p>
          </ImageCard>
        </Block>
      </ClassicLayout>
    </Section>
  );
}
