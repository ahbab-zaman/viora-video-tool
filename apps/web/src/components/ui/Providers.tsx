"use client";

import { type ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        <MotionProvider>{children}</MotionProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
