import type { Metadata } from "next";
import "./globals.css";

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
      >
        {children}
      </body>
    </html>
  );
}
