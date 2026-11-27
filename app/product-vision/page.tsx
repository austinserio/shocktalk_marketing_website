import type { Metadata } from "next";
import Image from "next/image";
import { ListSection, type ListItem } from "@/components/ListSection";
import {
  BackgroundImage,
  Block,
  Button,
  ClassicLayout,
  Heading,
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
const REEL = ["/images/iphone35c.png", "/images/iphone55.png", "/images/iphone56.png"];
const REEL_HALF = 12;

export default function ProductVisionPage() {
  return (
    <>
      {/* Hero: YouTube background, copy pinned bottom-left */}
      <Section
        first
        inset
        height="large"
        padding="none"
        align="end"
        wrapClassName="pt-section-xl pb-[3vw]"
        background={<YouTubeBackground videoId={VIDEO_ID} title="ShockTalk demo video" />}
      >
        <ClassicLayout width="narrow" align="left">
          <Block span={8} flush="y">
            <Heading level={2}>Learn about the longterm vision for our platform.</Heading>
          </Block>
          <Spacer span={4} flush="y" />
          <Block>
            <div data-reveal="slide">
              <Button href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} size="large">
                View Vision
              </Button>
            </div>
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
              ShockTalk seeks to decrease adverse mental health effects in Native
              American and Alaska Natives by connecting users to Native therapists
              trained and experienced in cultural humility through a
              telebehavioral and wellbeing app focused on healing unresolved
              historical and intergenerational trauma.
            </p>
          </Block>
        </ClassicLayout>
      </Section>

      <ListSection
        items={content.list as ListItem[]}
        padding="lg"
        gap={60}
        ratio={0.75}
        mediaGap={6}
        descGap={6}
        buttonGap={6}
      />

      {/* Need */}
      <Section inset height="medium">
        <ClassicLayout width="medium">
          <Block flush="top" className="text-center">
            <RichText
              html={`<h2>Need.</h2><p class="sqsrte-large">Decades of research demonstrate that Native American/Alaska Native (NA/AN) populations have disproportionately higher rates of mental health problems due to unresolved historical and intergenerational trauma.</p>`}
            />
          </Block>
          <Block className="text-center">
            <div data-reveal="slide">
              <Button href="/support" size="large">
                Connect With Us
              </Button>
            </div>
          </Block>
          <Spacer />
        </ClassicLayout>
      </Section>

      {/* Gallery reel: 40vh tall, first image centred, loops both ways */}
      <Section>
        <div className="flex h-[40vh] w-full justify-center overflow-hidden">
          {Array.from({ length: REEL_HALF * 2 + 1 }, (_, i) => {
            const src = REEL[(((i - REEL_HALF) % 3) + 3) % 3];
            return (
              <Image
                key={i}
                src={src}
                alt={src.split("/").pop()!.replace(".png", "")}
                width={1125}
                height={2277}
                sizes="20vh"
                className="h-full w-auto max-w-none shrink-0"
              />
            );
          })}
        </div>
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

      {/* Download CTA */}
      <Section inset height="small" background={<BackgroundImage src="/images/bg3.png" />}>
        <ClassicLayout width="medium">
          <Block span={7} flush="y">
            <Heading level={2}>ShockTalk is now live on iOS!</Heading>
          </Block>
          <Block span={5} flush="y" className="text-center">
            <div data-reveal="slide">
              <Button href={site.appStoreUrl} size="large">
                download
              </Button>
            </div>
          </Block>
        </ClassicLayout>
      </Section>
    </>
  );
}
