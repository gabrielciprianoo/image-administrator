import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ImageModal } from "@/components/ui";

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
      <body className="bg-neutral-50 dark:bg-neutral-950">
        <ImageModal />
        <div className="fixed inset-0 -z-10 bg-gradient-to-br from-neutral-100 via-white to-neutral-200 dark:from-neutral-900 dark:via-neutral-950 dark:to-black"></div>

        <div className="fixed -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gray-900/30 blur-[120px] -z-10 dark:hidden"></div>
        <div className="fixed top-1/2 -right-40 w-[400px] h-[400px] rounded-full bg-gray-600/20 blur-[100px] -z-10 dark:hidden"></div>
        <div className="fixed bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-gray-700/25 blur-[90px] -z-10 dark:hidden"></div>

        {/* Dark mode → manchas más visibles */}
        <div className="fixed -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-sky-200/25 blur-[160px] -z-10 hidden dark:block"></div>
        <div className="fixed top-1/2 -right-40 w-[450px] h-[450px] rounded-full bg-sky-100/20 blur-[140px] -z-10 hidden dark:block"></div>
        <div className="fixed bottom-0 left-1/3 w-[350px] h-[350px] rounded-full bg-sky-300/20 blur-[130px] -z-10 hidden dark:block"></div>

        <div className="relative z-10">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
