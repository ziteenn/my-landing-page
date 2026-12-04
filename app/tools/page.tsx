import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Tools — Niteen",
  description: "Tools section for Niteen.",
};

export default function ToolsPage() {
  return (
    <PageShell
      title="Tools"
      description="Tools content will be developed here."
    />
  );
}
