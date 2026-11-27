import type { Metadata } from "next";
import {
  FluidSection,
  type FluidSectionData,
} from "@/components/fluid/FluidSection";
import data from "@/content/fluid/account-deletion.json";

export const metadata: Metadata = {
  title: "Account Deletion",
};

const sections = data as FluidSectionData[];

export default function AccountDeletionPage() {
  return <FluidSection first data={sections[0]} />;
}
