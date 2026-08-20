import type { Metadata } from "next";
import { PsicologiaDemo } from "@/components/demo/PsicologiaDemo";

export const metadata: Metadata = {
  title: "Demo: página para consultorio de psicología",
  robots: { index: false, follow: false },
};

export default function PsicologiaDemoPage() {
  return <PsicologiaDemo />;
}
