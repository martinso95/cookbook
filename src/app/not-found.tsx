import type { Metadata } from "next";
import Link from "next/link";
import { PageMessage } from "@/components/page-message";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFoundPage() {
  return (
    <PageMessage
      title="Page not found"
      description="This page doesn't exist or has been moved."
      action={
        <Link href="/" className={buttonVariants()}>
          Go to Cookbook
        </Link>
      }
    />
  );
}
