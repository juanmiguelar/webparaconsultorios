import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FinalCTA() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <Container className="text-center">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-canvas sm:text-4xl">
          Haz que tu consultorio tenga la presencia digital que merece
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-line">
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

        <p className="mt-4 text-sm text-ink-600">
          Sin formularios complicados. Conversamos directamente por WhatsApp.
        </p>
      </Container>
    </section>
  );
}
