import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunkoshi Oasis | 5-Star Luxury Resort in Sindhuli, Nepal",
  description:
    "Discover a sanctuary of quiet luxury on the banks of the Sunkoshi River. Experience refined accommodations, local fine dining, and curated wilderness activities in Sindhuli, Nepal.",
  keywords: "luxury resort, sindhuli, sunkoshi river, nepal hotel, 5 star resort, retreat nepal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${jakarta.variable} font-sans bg-luxury-black text-luxury-ivory antialiased`}
      >
        <SmoothScroll>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
