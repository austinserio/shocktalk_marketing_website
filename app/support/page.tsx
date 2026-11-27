import type { Metadata } from "next";
import {
  FluidSection,
  type FluidSectionData,
} from "@/components/fluid/FluidSection";
import data from "@/content/fluid/support.json";

export const metadata: Metadata = {
  title: "Support",
};

const sections = data as FluidSectionData[];

export default function SupportPage() {
  return <FluidSection first data={sections[0]} />;
}
