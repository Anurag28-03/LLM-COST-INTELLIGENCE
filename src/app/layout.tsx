import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "TokenPilot — LLM Cost Optimizer",
  description: "Understand your LLM spend and find defensible optimization opportunities."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
