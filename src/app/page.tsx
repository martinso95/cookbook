import { CenteredPage } from "@/components/centered-page";
import { Logo } from "@/components/logo";

export default function HomePage() {
  return (
    <CenteredPage>
      <Logo size={72} />
      <h1 className="font-bold text-3xl">Cookbook</h1>
      <p className="text-muted-foreground">Recipes are on the way.</p>
    </CenteredPage>
  );
}
