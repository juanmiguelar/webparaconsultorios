import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FinalCTA() {
  return (
    <section className="bg-navy-900 py-20 sm:py-28">
      <Container className="text-center">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Haz que tu consultorio tenga la presencia digital que merece
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
          Cuéntanos sobre tu consultorio y podemos ayudarte a definir la página que
          necesitas.
        </p>

        <div className="mt-9 flex justify-center">
          <WhatsAppButton
            label="Solicitar cotización por WhatsApp"
            source="final_cta"
            size="lg"
          />
        </div>

        <p className="mt-4 text-sm text-slate-400">
          Sin formularios complicados. Conversamos directamente por WhatsApp.
        </p>
      </Container>
    </section>
  );
}
