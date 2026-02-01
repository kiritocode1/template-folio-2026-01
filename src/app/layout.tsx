import type { Metadata } from "next";
import NEWWEBSITEFONT from "../fonts";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Noise from "@/components/Noise";
import { NuqsAdapter } from "nuqs/adapters/next/app";

export const metadata: Metadata = {
  title: "John Doe — Portfolio",
  description: "Selected works of John Doe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${NEWWEBSITEFONT.className} antialiased bg-[#e8e6e1] text-[#1a1a1a] selection:bg-[#ff3300] selection:text-white overflow-x-hidden`}
      >
        <NuqsAdapter>
          <Noise />
          <CustomCursor />
          {children}
        </NuqsAdapter>
      </body>
    </html>
  );
}
