import type { Metadata } from "next";
import { ListSection, type ListItem } from "@/components/ListSection";
import {
  Block,
  Button,
  ClassicLayout,
  CtaBand,
  GalleryReel,
  Heading,
  Reveal,
  RichText,
  Section,
  Spacer,
  YouTubeBackground,
} from "@/components/ui";
import content from "@/content/product-vision.json";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product Vision",
};

const VIDEO_ID = "Qp5zFf6lSLw";
const REEL = ["iphone35c", "iphone55", "iphone56"].map((name) => ({
  src: `/images/${name}.png`,
  alt: name,
  width: 1125,
  height: 2277,
}));

export default function ProductVisionPage() {
  return (
    <>
      {/* Hero: YouTube background, copy pinned bottom-left */}
      <Section
        first
        inset
        height="large"
        paddingTop="xl"
        paddingBottom="edge"
        align="end"
        background={
          <YouTubeBackground videoId={VIDEO_ID} title="ShockTalk demo video" />
        }
      >
        <ClassicLayout width="narrow" align="left">
          <Block span={8} flush="y">
            <Heading level={2}>
              Learn about the longterm vision for our platform.
            </Heading>
          </Block>
          <Spacer span={4} flush="y" />
          <Block>
            <Reveal>
              <Button
                href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
                size="large"
              >
                View Vision
              </Button>
            </Reveal>
          </Block>
          <Spacer />
        </ClassicLayout>
      </Section>

      {/* Welcome */}
      <Section inset height="small">
        <ClassicLayout width="medium">
          <Spacer flush="top" />
          <Spacer />
          <Block span={5}>
            <Heading level={2}>Welcome.</Heading>
          </Block>
          <Spacer span={1} />
          <Block span={6}>
            <p className="m-0">
              ShockTalk seeks to decrease adverse mental health effects in
              Native American and Alaska Natives by connecting users to Native
              therapists trained and experienced in cultural humility through a
              telebehavioral and wellbeing app focused on healing unresolved
              historical and intergenerational trauma.
            </p>
          </Block>
        </ClassicLayout>
      </Section>

      <ListSection preset="cards" items={content.list as ListItem[]} />

      {/* Need */}
      <Section inset height="medium">
        <ClassicLayout width="medium">
          <Block flush="top" className="text-center">
            <RichText
              html={`<h2>Need.</h2><p class="sqsrte-large">Decades of research demonstrate that Native American/Alaska Native (NA/AN) populations have disproportionately higher rates of mental health problems due to unresolved historical and intergenerational trauma.</p>`}
            />
          </Block>
          <Block className="text-center">
            <Reveal>
              <Button href="/support" size="large">
                Connect With Us
              </Button>
            </Reveal>
          </Block>
          <Spacer />
        </ClassicLayout>
      </Section>

      {/* Gallery reel: 40vh tall, first image centred, loops both ways */}
      <Section>
        <GalleryReel images={REEL} />
      </Section>

      {/* Story */}
      <Section inset height="large" id="vision-story">
        <ClassicLayout width="narrow">
          <Block flush="top">
            <Heading level={2}>Story.</Heading>
          </Block>
          <Spacer />
          <Block>
            <RichText html={content.storyHtml} />
          </Block>
          <Spacer />
        </ClassicLayout>
      </Section>

      <CtaBand
        heading="ShockTalk is now live on iOS and Android!"
        action={
          <div className="flex flex-wrap justify-center gap-classic">
            <Button href={site.appStoreUrl} size="large">
              app store
            </Button>
            <Button href={site.playStoreUrl} size="large">
              google play
            </Button>
          </div>
        }
      />
    </>
  );
}
