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
      preset="profiles"
      title="Our Team"
      items={team as ListItem[]}
    />
  );
}
