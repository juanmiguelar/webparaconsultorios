import type { Metadata } from "next";
import Link from "next/link";
import { Source_Sans_3, Work_Sans, Lora, Karla } from "next/font/google";
import "../globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-CR"
      className={`${sourceSans.variable} ${workSans.variable} ${lora.variable} ${karla.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-dark bg-ink-950 px-4 py-2 text-xs text-line">
          <p>
            <span className="font-semibold text-canvas">Sitio demostrativo.</span> No
            representa a un cliente real.
          </p>
          <Link
            href="/"
            className="shrink-0 underline underline-offset-2 hover:text-accent-300"
          >
            Volver a WebParaConsultorios
          </Link>
        </div>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
