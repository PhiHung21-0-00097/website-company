import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Next.js Starter",
    template: "%s | Next.js Starter"
  },
  description: "Website được xây dựng với Next.js, TypeScript và Tailwind CSS.",
  applicationName: "Next.js Starter",
  authors: [{ name: "Website Team" }],
  creator: "Website Team",
  publisher: "Website Team",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: "Next.js Starter",
    title: "Next.js Starter",
    description: "Website được xây dựng với Next.js, TypeScript và Tailwind CSS."
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js Starter",
    description: "Website được xây dựng với Next.js, TypeScript và Tailwind CSS."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
