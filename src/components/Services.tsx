import { Scissors, Printer, ShieldCheck, Wrench } from "lucide-react";
import type { ReactNode } from "react";

const services: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: <Scissors size={28} strokeWidth={1.6} />,
    title: "Confecção sob Medida",
    description:
      "Peças exclusivas feitas especialmente para você, com tecidos de qualidade e acabamento impecável.",
  },
  {
    icon: <Printer size={28} strokeWidth={1.6} />,
    title: "Serigrafia",
    description:
      "Estampas personalizadas para camisetas, uniformes e brindes com cores vibrantes e durabilidade.",
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={1.6} />,
    title: "Uniformes",
    description:
      "Uniformes profissionais para empresas, escolas e eventos, com personalização completa.",
  },
  {
    icon: <Wrench size={28} strokeWidth={1.6} />,
    title: "Consertos e Ajustes",
    description:
      "Ajustes e reparos em roupas com precisão e cuidado para deixar tudo no tamanho ideal.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="campo filete-cima filete-baixo scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-3xl font-semibold text-on-field sm:text-4xl md:text-5xl">
          Nossos Serviços
        </h2>

        <ul className="mt-10 grid border-t border-on-field-rule sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="border-b border-on-field-rule/50 py-7 sm:px-6 sm:odd:pl-0 sm:even:border-l lg:border-b-0 lg:border-l lg:py-9 lg:first:border-l-0 lg:first:pl-0 lg:even:pl-6 lg:last:pr-0"
            >
              <div className="flex items-center gap-4 sm:block">
                <div className="flex text-gold sm:mb-5">{service.icon}</div>
                <h3 className="text-xl font-semibold text-on-field">{service.title}</h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-on-field-2">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
