import type { Metadata } from "next";
import { FluidSection, type FluidSectionData } from "@/components/fluid/FluidSection";
import { BackgroundVideo } from "@/components/ui";
import data from "@/content/fluid/pricing.json";

export const metadata: Metadata = {
  title: "pricing",
};

const [hero, ...rest] = data as FluidSectionData[];

export default function PricingPage() {
  return (
    <>
      <FluidSection first data={hero} background={<BackgroundVideo />} />
      {rest.map((section, i) => (
        <FluidSection key={i} data={section} />
      ))}
    </>
  );
}
