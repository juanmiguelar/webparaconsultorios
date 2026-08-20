import type { Metadata } from "next";
import { DentalDemo } from "@/components/demo/DentalDemo";

export const metadata: Metadata = {
  title: "Demo: página para consultorio dental",
  robots: { index: false, follow: false },
};

export default function DentalDemoPage() {
  return <DentalDemo />;
}
