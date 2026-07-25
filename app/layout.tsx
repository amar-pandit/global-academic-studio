import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://globalacademicstudio.com"),

  title: {
    default: "Global Academic Studio | Assignment, Thesis & Web Development",
    template: "%s | Global Academic Studio",
  },

  description:
    "Global Academic Studio provides Assignment Writing, Thesis, Research Papers, Programming Projects, Web Development, AI/ML Solutions, Graphic Design and Academic Support worldwide.",

  keywords: [
    "Assignment Help",
    "Thesis Writing",
    "Research Paper",
    "Programming Assignment",
    "Web Development",
    "AI Project",
    "Machine Learning",
    "Final Year Project",
    "Graphic Design",
    "Global Academic Studio",
  ],

  authors: [
    {
      name: "Global Academic Studio",
    },
  ],

  creator: "Global Academic Studio",

  publisher: "Global Academic Studio",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Global Academic Studio",
    description:
      "Professional Academic & IT Services for Students and Businesses.",
    url: "https://globalacademicstudio.com",
    siteName: "Global Academic Studio",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Global Academic Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Global Academic Studio",
    description:
      "Professional Academic & IT Services Worldwide.",
    images: ["/images/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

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