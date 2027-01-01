import type { ReactNode } from "react";

// A page with a small amount of content in the middle of the screen.
export function CenteredPage({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-5 text-center">
      {children}
    </main>
  );
}
