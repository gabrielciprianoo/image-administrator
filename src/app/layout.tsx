import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Galeria De Imagenes",
  description: "Galeria que permite buscar imagenes de manera sencilla",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
        
      <body className={outfit.className}>
        <ThemeProvider
         attribute="class"         
          defaultTheme="system"     
          enableSystem              
          disableTransitionOnChange 
          >
          {children}
        </ThemeProvider>
      </body>
        
    </html>
  );
}
