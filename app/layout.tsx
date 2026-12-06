import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AquaFlow Plumbing Co. | Better Flow. Better Living.",
  description: "Professional plumbing services, pipe repairs, leak detection, drain cleaning and bathroom fitting. Book a service with AquaFlow Plumbing Co.",
  keywords: ["plumbing", "plumber", "pipe repair", "leak detection", "drain cleaning"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
