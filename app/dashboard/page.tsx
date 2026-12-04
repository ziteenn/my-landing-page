import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Dashboard — Niteen",
  description: "Dashboard section for Niteen.",
};

export default function DashboardPage() {
  return (
    <PageShell
      title="Dashboard"
      description="Dashboard content will be developed here."
    />
  );
}
