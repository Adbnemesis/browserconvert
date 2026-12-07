import type { Metadata } from "next";
import { RootShell, buildRootMetadata, rootViewport } from "@/components/layout/RootShell";

export const metadata: Metadata = buildRootMetadata("pt");
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="pt">{children}</RootShell>;
}
