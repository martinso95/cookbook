import Image from "next/image";
import logo from "@/assets/logo.svg";

// Always shown next to the name "Cookbook", so screen readers can skip it
// (empty alt). Loads right away because it sits at the top of the page.
export function Logo({ size }: { size: number }) {
  return <Image src={logo} alt="" width={size} height={size} loading="eager" />;
}
