import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PwaInstall } from "./_components/pwa-install";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meliza",
  description: "Meliza automation and operations agent.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>
          {children}
          <PwaInstall />
        </TooltipProvider>
      </body>
    </html>
  );
}
