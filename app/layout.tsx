import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthSessionProvider } from "@/components/auth/session-provider";
import { ToastProvider } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { ScrollToTop } from "@/components/scroll-to-top";
import "./globals.css";

export const metadata: Metadata = {
  title: "AnamSoft – Websites for small businesses, studios & local services",
  description:
    "AnamSoft builds fast, modern websites for small businesses, studios and local services — designed to look credible online and turn visitors into enquiries.",
  keywords: [
    "small business website",
    "website design Lithuania",
    "Vilnius web designer",
    "studio website",
    "booking website",
    "business website templates",
  ],
  openGraph: {
    title: "AnamSoft – Websites for small businesses, studios & local services",
    description:
      "AnamSoft builds fast, modern websites for small businesses, studios and local services — designed to look credible online and turn visitors into enquiries.",
    url: "https://anamsoft.com",
    siteName: "Anam Soft",
    type: "website",
    locale: "en_LT",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnamSoft – Websites for small businesses, studios & local services",
    description:
      "AnamSoft builds fast, modern websites for small businesses, studios and local services — designed to look credible online and turn visitors into enquiries.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans">
        <ToastProvider>
          <AuthSessionProvider>
            {children}
            <ScrollToTop />
          </AuthSessionProvider>
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  );
}
