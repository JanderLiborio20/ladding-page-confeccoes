import { ArrowRight, Scissors, Printer, ShieldCheck, Wrench } from "lucide-react";
import { quoteLink } from "@/lib/business";
import type { ReactNode } from "react";

// `ask` é o que vai escrito na mensagem do WhatsApp
const services: { icon: ReactNode; title: string; description: string; ask: string }[] = [
  {
    icon: <Scissors size={28} strokeWidth={1.6} />,
    title: "Confecção sob Medida",
    ask: "roupa sob medida",
    description:
      "Peças exclusivas feitas especialmente para você, com tecidos de qualidade e acabamento impecável.",
  },
  {
    icon: <Printer size={28} strokeWidth={1.6} />,
    title: "Serigrafia",
    ask: "serigrafia",
    description:
      "Estampas personalizadas para camisetas, uniformes e brindes com cores vibrantes e durabilidade.",
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={1.6} />,
    title: "Uniformes",
    ask: "uniformes",
    description:
      "Uniformes profissionais para empresas, escolas e eventos, com personalização completa.",
  },
  {
    icon: <Wrench size={28} strokeWidth={1.6} />,
    title: "Consertos e Ajustes",
    ask: "conserto ou ajuste",
    description:
      "Ajustes e reparos em roupas com precisão e cuidado para deixar tudo no tamanho ideal.",
  },
];

/** Espaçamento por posição: 2 colunas no tablet, 4 no computador, com a linha entre elas. */
const cellClass = (i: number) =>
  [
    "flex flex-col border-b border-on-field-rule/50 py-7 lg:border-b-0 lg:py-9",
    i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6",
    i === 0 ? "lg:pl-0" : "lg:border-l lg:pl-6",
    i === services.length - 1 ? "lg:pr-0" : "lg:pr-6",
  ].join(" ");

export default function Services() {
  return (
    <section id="servicos" className="campo filete-cima filete-baixo scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-3xl font-semibold text-on-field sm:text-4xl md:text-5xl">
          Nossos Serviços
        </h2>

        <ul className="mt-10 grid border-t border-on-field-rule sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.title} className={cellClass(i)}>
              <div className="flex items-center gap-4 sm:block">
                <div className="flex text-gold sm:mb-5">{service.icon}</div>
                <h3 className="text-xl font-semibold text-on-field">{service.title}</h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-on-field-2">
                {service.description}
              </p>
              <a
                href={quoteLink(service.ask)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-gold underline-offset-4 hover:underline sm:mt-auto sm:pt-4"
              >
                Pedir orçamento
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
