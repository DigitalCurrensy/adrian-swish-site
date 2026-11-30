import type { ReactNode } from "react";
import { PublicJsonLd } from "@/components/site/PublicJsonLd";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <PublicJsonLd />
      {children}
    </>
  );
}
