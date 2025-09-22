import "./globals.css";
import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { AosInit } from "./components/aos-init";

const lato = Lato({
  subsets: ["latin"],
  weight: ['400', '700']
})

export const metadata: Metadata = {
  title: "BankPage",
  description: "A simple bank landing page",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={lato.className}>
        {children}
        <AosInit />
      </body>
    </html>
  );
}
