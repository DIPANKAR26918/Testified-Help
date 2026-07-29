import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description =
    "Guidance for Testified test booking, prescription upload, home collection, partner labs, payments, reports, and policies.";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Testified Help Center",
      template: "%s | Testified Help",
    },
    description,
    icons: {
      icon: "/brand/testified-mark.png",
      shortcut: "/brand/testified-mark.png",
      apple: "/brand/testified-mark.png",
    },
    openGraph: {
      type: "website",
      title: "Testified Help Center",
      description,
      url: origin,
      siteName: "Testified Help Center",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1747,
          height: 907,
          alt: "Testified Help Center — Answers for every step of your test.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Testified Help Center",
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
