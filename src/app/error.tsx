"use client"; // Next.js requires error pages to be Client Components.

import { PageMessage } from "@/components/page-message";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <PageMessage
      title="Something went wrong"
      description="Please try again in a moment."
      action={<Button onClick={() => retry()}>Try again</Button>}
    />
  );
}
