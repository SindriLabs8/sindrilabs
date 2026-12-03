import type { Metadata } from "next";
import FrontPage from "@/components/editorial/front-page";

export const metadata: Metadata = {
  title: "Trial Post - Independent Stories",
  description: "Independent stories and analysis from Trial Post.",
};

export default function BlogPage() {
  return <FrontPage />;
}