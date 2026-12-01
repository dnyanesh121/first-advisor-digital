import type { Metadata } from "next";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import ClientEffects from "@/components/ClientEffects";

export const metadata: Metadata = {
  title: "First Advisors Digital – Digital Marketing Agency in Mumbai",
  description: "Full-service digital marketing: SEO, performance ads, social media, content, websites, email & WhatsApp marketing and branding.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=Poppins:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
        <ClientEffects />
      </body>
    </html>
  );
}
