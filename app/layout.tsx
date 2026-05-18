import type { Metadata } from "next";
import "./globals.css";
import { businessData } from "@/public/businessData";

export const metadata: Metadata = {
  title: {
    default: businessData.seo.title,
    template: `%s | ${businessData.brand.name}`,
  },
  description: businessData.seo.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-background">
        {children}
      </body>
    </html>
  );
}
