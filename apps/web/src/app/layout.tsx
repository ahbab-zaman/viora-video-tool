import { Inter } from "next/font/google";
import { Providers } from "@/components/ui/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Viora",
  description: "AI-powered video creation platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-background text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}