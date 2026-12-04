import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About — Niteen",
  description: "About section for Niteen.",
};

export default function AboutPage() {
  return (
    <PageShell
      title="About"
      description="About content will be developed here."
    />
  );
}
