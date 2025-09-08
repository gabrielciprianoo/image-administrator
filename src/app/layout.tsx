import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Galeria De Imagenes",
  description: "Galeria que permite buscar imagenes de manera sencilla",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      className={`${outfit.className} bg-gradient-to-br bg-neutral-900`}
      >
        {children}
      </body>
    </html>
  );
}
