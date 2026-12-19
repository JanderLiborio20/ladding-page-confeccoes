import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/business";

// quem nunca encomendou roupa sob medida não sabe por onde começar: os passos tiram essa dúvida
const steps = [
  {
    title: "Chame no WhatsApp",
    text: "Conte o que você precisa. Se tiver, mande uma foto ou o modelo de referência.",
  },
  {
    title: "Receba o orçamento",
    text: "Combinamos tecido, quantidade, valor e prazo antes de começar, sem compromisso.",
  },
  {
    title: "Medidas e prova",
    text: "Tiramos as medidas no ateliê e, nas peças sob medida, fazemos a prova para ajustar.",
  },
  {
    title: "Retire sua peça",
    text: "Tudo conferido e pronto no prazo combinado, no nosso ateliê na Compensa.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-16 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">Como funciona</h2>

        <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-ink pt-5">
              <span className="text-sm font-semibold text-gold-ink">Passo {i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{step.text}</p>
            </li>
          ))}
        </ol>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-13 w-full items-center justify-center gap-3 bg-field px-8 text-base font-semibold text-on-field transition-colors hover:bg-field-deep sm:w-auto md:mt-12"
        >
          <MessageCircle size={22} aria-hidden="true" />
          Começar meu orçamento
        </a>
      </div>
    </section>
  );
}
