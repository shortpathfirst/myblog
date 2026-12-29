import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto } from "next/font/google";
import "@/styles/globals.css";
import "katex/dist/katex.min.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
// import { unstable_ViewTransition as ViewTransition } from "react";
// import type {} from "react/experimental";

const siteUrl = "https://shortpathfirst.github.io/myblog";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "My Portfolio Blog ",
  description: "Insights on Web Development, Data science & Personal Projects. Showcasing projects in data science, machine learning, and full-stack web development.",
  keywords: ["Data Science", "Web Development", "Machine Learning", "Python", "JavaScript", "Portfolio", "Next.js", "React"],
  authors: [{ name: "Andrea Zcodingstudio", url: siteUrl }],
  openGraph: {
    title: "My Portfolio Blog",
    description: "Explore real-world projects and blog posts in data science and web development.",
    url: siteUrl,
    siteName: "My Portfolio Blog",
    images: [
      {
        url: `${siteUrl}/preview.png`,
        width: 1200,
        height: 630,
        alt: "Portfolio Preview Image",
      },
    ],
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable}`}>
      <body>
        <div style={{ "display": "flex", "flexDirection": "column", "minHeight": "100svh" }}>
          <Navbar></Navbar>
          <main style={{ flex: 1, width: "100%", minWidth: 0, scrollPaddingTop: '80px' }}>
            {/* <ViewTransition>{children}</ViewTransition> */}
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
