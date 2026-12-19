import { Star } from "lucide-react";

// PLACEHOLDER: nomes e textos fictícios, só para o layout não ficar vazio.
// Substituir pelas avaliações reais do Google antes de publicar o site.
const testimonials = [
  {
    name: "Ana Paula Ribeiro",
    role: "Vestido sob medida",
    text: "Excelente qualidade e atendimento! As peças ficaram perfeitas, sob medida e com acabamento impecável.",
  },
  {
    name: "Marcos Bentes",
    role: "Uniformes para empresa",
    text: "A serigrafia ficou incrível! Cores vibrantes e duráveis. Recomendo para uniformes e camisetas personalizadas.",
  },
  {
    name: "Rosângela Farias",
    role: "Ajustes e consertos",
    text: "Serviço rápido e profissional. Fiz ajustes em várias roupas e todas ficaram como novas. Super indico!",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => part.length > 2)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export default function Testimonials() {
  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
          O que Dizem Nossos Clientes
        </h2>

        <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col border-t-2 border-ink pt-6">
                <div className="flex gap-1 text-gold" role="img" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-2">
                  <p>&ldquo;{t.text}&rdquo;</p>
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center bg-field text-sm font-semibold text-on-field-2"
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
