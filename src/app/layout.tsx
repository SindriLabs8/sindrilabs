import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import IntroLoader from "@/components/intro-loader";
import RouteFeedback from "@/components/route-feedback";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sindri Labs",
  description:
    "Sindri Labs is a full stack developer building thoughtful web products with React, Node.js, Laravel, and modern web technologies.",
  keywords: [
    "Sindri Labs",
    "Sindri Labs Developer",
    "Sindri Labs Portfolio",
    "Sindri Labs Fullstack Developer",
    "Sindri Portfolio",
    "Sindri Labs Indonesia",
    "Fullstack Developer",
    "17 year old programmer",
    "Indonesian Web Developer",
    "Young Fullstack Developer",
    "React Developer",
    "Next.js Portfolio",
    "Tailwind CSS Developer",
    "MERN Stack Projects",
    "MongoDB Developer",
    "Tri Putra Harza Indonesia",
    "Fullstack Developer",
    "17 year old programmer",
    "Indonesian Web Developer",
    "Young Fullstack Developer",
    "React Developer",
    "Next.js Portfolio",
    "Tailwind CSS Developer",
    "MERN Stack Projects",
    "MongoDB Developer",
    "Node.js Developer",
    "Next.js Developer",
    "Frontend Developer Indonesia",
    "Backend Developer Indonesia",
    "Fullstack Web Developer",
    "Freelance Web Developer",
    "Junior Fullstack Developer",
    "Next.js Tailwind Portfolio",
    "Modern Developer Portfolio",
    "Open Source Developer",
    "Developer from Palu Indonesia",
    "Tri Putra Harza Blog",
    "Personal Portfolio Website",
    "Best Developer Portfolio 2025",
    "Young Web Developer 2025",
    "Student Fullstack Developer",
    "React Projects Portfolio",
    "Next.js React Developer",
    "Web Developer Southeast Asia",
    "Tailwind Next.js Projects",
    "Tri Putra Harza GitHub",
    "Tri Putra Harza Projects",
  ],
  authors: [{ name: "Tri Putra Harza" }],
  icons: { icon: "/icon.jpg" },
  twitter: {
    card: "summary_large_image",
    title: "Tri Putra Harza – Fullstack Developer",
    description:
      "Meet Tri Putra Harza, a passionate young fullstack developer creating real-world apps using React, Node.js, and Laravel.",
    images: ["/triputra-avatar.jpg"],
    creator: "@triputraharza",
  },
  openGraph: {
    title: "Tri Putra Harza — Software Engineer",
    description: "Software, given intent.",
    images: [
      {
        url: "/icon.jpg",
        width: 512,
        height: 512,
        alt: "Tri Putra Harza monogram",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <IntroLoader />
        <RouteFeedback />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
