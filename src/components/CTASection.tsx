import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/business";

export default function CTASection() {
  return (
    <section id="contato" className="campo filete-cima scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-12 md:px-8">
        <div>
          <h2 className="text-3xl font-semibold text-on-field sm:text-4xl md:text-5xl">
            Pronto para vestir qualidade?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-field-2">
            Entre em contato conosco e solicite seu orçamento sem compromisso.
            Atendemos com dedicação e carinho em cada detalhe.
          </p>
        </div>

        <div className="md:justify-self-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-gold px-8 text-lg font-semibold text-field-deep transition-colors hover:bg-gold-2 sm:w-auto"
          >
            <MessageCircle size={22} aria-hidden="true" />
            Fale pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
