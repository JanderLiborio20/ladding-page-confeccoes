import Image from "next/image";
import { MapPin } from "lucide-react";
import { business } from "@/lib/business";

const milestones = [
  {
    year: "2005",
    text: "O sonho começou com uma máquina de costura na sala de casa e muita vontade de criar.",
  },
  {
    year: "2010",
    text: "Abrimos nosso primeiro ateliê e começamos a atender empresas com uniformes personalizados.",
  },
  {
    year: "2016",
    text: "Expandimos para a serigrafia, trazendo estampas de alta qualidade para nossos clientes.",
  },
  {
    year: "Hoje",
    text: "Somos referência na região, unindo tradição artesanal com técnicas modernas de confecção.",
  },
];

/** Ponto-cruz dourado, o mesmo da estampa de pesponto. */
function PontoCruz() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      aria-hidden="true"
      className="absolute top-1.5 -left-[10px] bg-paper-2"
    >
      <path
        d="M5 5l12 12M17 5L5 17"
        stroke="var(--color-gold-ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MyStory() {
  return (
    <section id="historia" className="scroll-mt-16 bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">Minha História</h2>
          <p className="mt-4 text-lg text-muted">
            Uma jornada de paixão pela costura e dedicação a cada detalhe.
          </p>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* O Street View embutido mostrava a rua do lado; até chegar uma foto da fachada
              (ou da Vitória no ateliê), o quadro leva às fotos reais do perfil no Google. */}
          <figure className="lg:sticky lg:top-24 lg:self-start">
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="campo group flex h-72 flex-col items-center justify-center gap-5 border border-edge px-6 text-center sm:h-80"
            >
              <Image src="/images/logo.png" alt="" width={96} height={96} className="ring-1 ring-on-field-rule/60" />
              <span className="inline-flex min-h-11 items-center gap-2 font-semibold text-gold group-hover:underline">
                <MapPin size={20} aria-hidden="true" />
                Ver a fachada e as fotos no Google Maps
              </span>
            </a>
            <figcaption className="mt-3 border-l-2 border-gold pl-3 text-sm text-muted">
              Nosso ateliê na {business.address.street}, {business.address.district}
            </figcaption>
          </figure>

          {/* Linha do tempo costurada: um pesponto dourado liga os anos */}
          <ol className="relative ml-[10px]">
            <span aria-hidden="true" className="costura absolute top-3 bottom-3 left-[-1px] w-[2px]" />
            {milestones.map((item) => (
              <li key={item.year} className="relative pb-10 pl-9 last:pb-0">
                <PontoCruz />
                <p className="text-2xl font-semibold text-gold-ink sm:text-3xl">{item.year}</p>
                <p className="mt-2 max-w-md text-base leading-relaxed text-ink-2 sm:text-lg">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
