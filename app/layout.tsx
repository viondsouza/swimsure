import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "SwimSure · A swim school inside your society's pool",
  description:
    "Swimming lessons for children aged 5–12 inside your Bengaluru apartment society's pool. A certified coach and a lifeguard at every class. ₹5,400 a month for 12 classes.",
  openGraph: {
    title: "SwimSure · A swim school inside your society's pool",
    description: "Certified coach + lifeguard at every batch. Max 10 children, Mon/Wed/Fri evenings, no travel.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body>{children}</body>
    </html>
  );
}
