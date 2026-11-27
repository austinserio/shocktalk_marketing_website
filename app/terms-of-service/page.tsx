import type { Metadata } from "next";
import {
  FluidSection,
  type FluidSectionData,
} from "@/components/fluid/FluidSection";
import data from "@/content/fluid/terms-of-service.json";

export const metadata: Metadata = {
  title: "Terms of Service",
};

const sections = data as FluidSectionData[];

export default function TermsOfServicePage() {
  return <FluidSection first data={sections[0]} />;
}
