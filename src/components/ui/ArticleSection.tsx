import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type ArticleSectionProps = {
  children: ReactNode;
  tone?: "white" | "slate";
  className?: string;
};

export function ArticleSection({ children, tone = "white", className = "" }: ArticleSectionProps) {
  const bg = tone === "slate" ? "bg-slate-50" : "bg-white";

  return (
    <section className={`${bg} py-12 sm:py-16 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
