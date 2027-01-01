import type { ReactNode } from "react";
import { CenteredPage } from "@/components/centered-page";

type PageMessageProps = {
  title: string;
  description: string;
  action: ReactNode;
};

// A full-page message with one way forward, for example "Page not found".
export function PageMessage({ title, description, action }: PageMessageProps) {
  return (
    <CenteredPage>
      <h1 className="font-bold text-2xl">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
      {action}
    </CenteredPage>
  );
}
