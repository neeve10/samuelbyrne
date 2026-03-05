import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Samuel Byrne — AI Learning Designer",
  description:
    "Portfolio of Samuel Byrne, an AI Learning Designer building delightful web experiences and vibe-coded applications.",
};

export const viewport: Viewport = {
  themeColor: "#4338ca",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${jetbrainsMono.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
