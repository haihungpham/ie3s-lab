import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditLoader from "@/components/ui/EditLoader";
import { getSiteConfig } from "@/lib/data";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getSiteConfig();
  return { title: search.title, description: search.description };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteConfig();

  return (
    <html lang="en" className={beVietnam.variable}>
      <body>
        <Navbar />
        <main className="min-h-[60vh]">{children}</main>
        <Footer text={site.footer} />
        <EditLoader />
      </body>
    </html>
  );
}
