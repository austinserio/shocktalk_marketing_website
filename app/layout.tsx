import type { Metadata } from "next";
import { Jost, Poppins } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ShockTalk",
    template: "%s — ShockTalk",
  },
  description:
    "ShockTalk is a culturally tailored telemental health platform for Indigenous peoples.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "100x100" },
    ],
    apple: [{ url: "/icon.png", sizes: "100x100", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${jost.variable} js-anim h-full`}
    >
      <body className="min-h-full antialiased">
        {/* Without JS the reveal animations never run, so show everything. */}
        <noscript>
          <style>{`html.js-anim * { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <SiteShell>{children}</SiteShell>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
