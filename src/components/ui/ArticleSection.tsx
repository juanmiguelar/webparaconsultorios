import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type ArticleSectionProps = {
  children: ReactNode;
  tone?: "canvas" | "surface";
  className?: string;
};

export function ArticleSection({ children, tone = "canvas", className = "" }: ArticleSectionProps) {
  const bg = tone === "surface" ? "bg-surface" : "bg-canvas";

  return (
    <section className={`${bg} py-12 sm:py-16 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
