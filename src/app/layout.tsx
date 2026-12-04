import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noufal, Shopify Developer Portfolio",
  description: "Shopify developer portfolio, animated and 3D, built section by section.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
