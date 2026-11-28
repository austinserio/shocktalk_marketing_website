import type { ReactNode } from "react";
import { BackgroundImage } from "./Backgrounds";
import { Block, ClassicLayout } from "./ClassicLayout";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/*
  Closing call-to-action band: a short (small) section over a background image,
  heading on the left (7 of 12 columns), centred button on the right (5),
  stacked on phones. Matches the end of Product Vision on the live site.
*/
export function CtaBand({
  heading,
  action,
  image = "/images/bg3.png",
}: {
  heading: ReactNode;
  /** usually a <Button size="large"> */
  action: ReactNode;
  image?: string;
}) {
  return (
    <Section inset height="small" background={<BackgroundImage src={image} />}>
      <ClassicLayout width="medium">
        <Block span={7} flush="y">
          <Heading level={2}>{heading}</Heading>
        </Block>
        <Block span={5} flush="y" className="text-center">
          <Reveal>{action}</Reveal>
        </Block>
      </ClassicLayout>
    </Section>
  );
}
