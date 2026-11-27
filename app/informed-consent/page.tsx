import type { Metadata } from "next";
import {
  FluidSection,
  type FluidSectionData,
} from "@/components/fluid/FluidSection";
import data from "@/content/fluid/informed-consent.json";

export const metadata: Metadata = {
  title: "Informed Consent",
};

const sections = data as FluidSectionData[];

export default function InformedConsentPage() {
  return <FluidSection first data={sections[0]} />;
}
