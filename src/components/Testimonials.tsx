import { ExternalLink, Star } from "lucide-react";
import { business } from "@/lib/business";

/**
 * Avaliações reais do perfil no Google, copiadas com o primeiro nome e a inicial.
 * Vazio: a seção mostra só a nota e o link para o Google (nada de depoimento inventado).
 */
const reviews: { name: string; service?: string; text: string }[] = [];

const Stars = ({ size = 16 }: { size?: number }) => (
  <div className="flex gap-1 text-gold" role="img" aria-label="5 de 5 estrelas">
    {Array.from({ length: 5 }).map((_, j) => (
      <Star key={j} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
          O que dizem nossos clientes
        </h2>

        <div className="mt-10 flex flex-col gap-6 border-t-2 border-ink pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <div className="flex items-center gap-5">
            <span className="text-6xl leading-none font-semibold text-ink">5,0</span>
            <div>
              <Stars size={22} />
              <p className="mt-2 text-ink-2">Nota dos clientes no Google</p>
            </div>
          </div>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-ink px-6 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Ver avaliações no Google
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {reviews.map((r) => (
              <li key={r.name}>
                <figure className="flex h-full flex-col border-t border-rule pt-6">
                  <Stars />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-2">
                    <p>&ldquo;{r.text}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-5">
                    <span className="block font-semibold text-ink">{r.name}</span>
                    {r.service && <span className="text-sm text-muted">{r.service}</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
