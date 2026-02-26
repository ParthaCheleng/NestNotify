import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PlatformProvider } from "@/lib/store";
import { NavigationDock } from "@/components/NavigationDock";
import { GlobalLoader } from "@/components/GlobalLoader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Placement Suite | Unified Ecosystem",
  description: "A full-stack placement operating system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#030303] text-gray-100 min-h-screen flex flex-col antialiased selection:bg-emerald-500/30`}>
        {/* Global Background gradients */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="absolute top-[40%] left-[50%] translate-x-[-50%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen w-full">
          <PlatformProvider>
            <GlobalLoader>
              <NavigationDock />
              <main className="flex-1 w-full pt-28 flex flex-col overflow-x-hidden">
                {children}
              </main>
            </GlobalLoader>
          </PlatformProvider>
        </div>
      </body>
    </html>
  );
}
