import type { Metadata } from "next";
import { ListSection, type ListItem } from "@/components/ListSection";
import team from "@/content/team.json";

export const metadata: Metadata = {
  title: "team",
};

export default function TeamPage() {
  return (
    <ListSection
      first
      title="Our Team"
      items={team as ListItem[]}
      padding="md"
      gap={100}
      ratio={4 / 3}
      mediaGap={4}
      descGap={1}
    />
  );
}
