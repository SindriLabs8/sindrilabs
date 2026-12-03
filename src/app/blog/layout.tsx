import Publication from "@/components/editorial/publication";

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Publication>{children}</Publication>;
}
