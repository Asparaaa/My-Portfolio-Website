import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Dither from "../components/Dither";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sulthan Saladin Ramadhana Sulun",
  description: "My personal portfolio",
};

function hexToRgb(hex: string): [number, number, number] {
  hex = hex.replace(/^#/, "");
  const bigint = parseInt(hex, 16);
  const r = ((bigint >> 16) & 255) / 255;
  const g = ((bigint >> 8) & 255) / 255;
  const b = (bigint & 255) / 255;
  return [r, g, b];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Dither Background*/}
        <div className="fixed inset-0 -z-10 w-full h-full">
          <Dither
            waveSpeed={0.02}
            waveFrequency={5}
            waveAmplitude={0.5}
            waveColor={hexToRgb("#02006c")}
            enableMouseInteraction={true}
          />
        </div>

        {/* Navbar*/}
        <div className="relative z-10">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
