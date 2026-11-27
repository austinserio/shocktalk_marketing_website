import Image from "next/image";
import {
  BackgroundVideo,
  Block,
  Button,
  ClassicLayout,
  Heading,
  Section,
} from "@/components/ui";
import { site } from "@/lib/site";

/*
  Squarespace "card" image block. Desktop: image (41%) on the right, caption
  (41%, 9% side inset) on the left, vertically centred. Phone: stacked, the
  caption inset 9% from the top/left. Spacing percentages match the live block.
*/
export default function HomePage() {
  return (
    <Section first inset height="medium" background={<BackgroundVideo />}>
      <ClassicLayout>
        <Block flush="y">
          <figure className="m-0 flex flex-col md:flex-row-reverse md:justify-between">
            <div className="w-full md:w-[41%]" data-reveal="slide">
              <Image
                src="/images/ios-home.png"
                alt="ShockTalk iOS home screen"
                width={1203}
                height={2484}
                priority
                sizes="(min-width: 768px) 20vw, 50vw"
                className="mx-auto block h-auto w-1/2"
              />
            </div>
            <figcaption className="ml-[9%] mt-[9%] flex w-[91%] items-center md:mx-[9%] md:mt-0 md:w-[41%]">
              <div className="w-full">
                <Heading level={3}>Welcome to ShockTalk.io</Heading>
                <div className="mt-[6%]">
                  <p className="mb-4 mt-0 text-large">
                    ShockTalk is a culturally tailored telemental health
                    platform for Indigenous peoples.
                  </p>
                  <p className="mb-0 mt-4">
                    We’re glad you found us! ShockTalk is live on the App Store.
                    Providers now available in New York State.
                  </p>
                </div>
                <div className="mt-[8%]">
                  <Button href={site.appStoreUrl}>access the platform</Button>
                </div>
              </div>
            </figcaption>
          </figure>
        </Block>
      </ClassicLayout>
    </Section>
  );
}
