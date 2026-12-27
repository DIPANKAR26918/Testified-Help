import Script from "next/script";
import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./redesign.css";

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
    "Explore how Testified helps you arrange diagnostic tests, review booking details, and follow service updates.";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Testified | Easier diagnostic test bookings",
      template: "%s | Testified",
    },
    description,
    icons: {
      icon: "/brand/testified-app-icon.png",
      shortcut: "/brand/testified-app-icon.png",
      apple: "/brand/testified-app-icon.png",
    },
    openGraph: {
      type: "website",
      title: "Testified | Easier diagnostic test bookings",
      description,
      url: origin,
      siteName: "Testified",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1740,
          height: 904,
          alt: "Testified — Easier diagnostic test bookings",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Testified | Easier diagnostic test bookings",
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
      <body>{children}
        <Script id="microsoft-clarity" strategy="afterInteractive">
  {`
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zqfh30kh2q");
  `}
</Script>
      </body>
    </html>
  );
}
