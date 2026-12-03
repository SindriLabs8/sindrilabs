import type { Metadata } from "next";
import { LatestPage } from "@/components/editorial/front-page";

export const metadata: Metadata = {
  title: "Latest - Trial Post",
  description: "All reporting and analysis from Trial Post.",
};

export default function LatestRoute() {
  return <LatestPage />;
}
