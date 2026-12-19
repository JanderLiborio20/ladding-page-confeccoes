import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { business, whatsappUrl } from "@/lib/business";

export default function Hero() {
  return (
    <section className="campo filete-baixo">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-12 md:grid-cols-[1.1fr_1fr] md:gap-14 md:px-8 md:pt-16 md:pb-20">
        <div className="entra">
          <Image
            src="/images/logo.png"
            alt="Vitória Confecções & Serigrafia"
            width={112}
            height={112}
            className="mb-9 hidden ring-1 ring-on-field-rule/50 md:block"
          />

          <p className="text-base font-semibold text-gold sm:text-lg">
            {business.name}
          </p>

          {/* quem chega pelo Google precisa ver logo o que fazemos e onde */}
          <h1 className="mt-3 text-[2.3rem] leading-[1.05] font-semibold text-on-field sm:text-5xl lg:text-6xl">
            Roupas sob medida, uniformes e serigrafia em Manaus
          </h1>

          <div className="mt-6 flex items-center gap-4 md:mt-8">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
            <p className="text-lg font-medium text-on-field-2 sm:text-xl">
              {business.tagline}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex min-h-13 w-full items-center justify-center gap-3 bg-gold px-8 text-base font-semibold text-field-deep transition-colors hover:bg-gold-2 sm:w-auto md:mt-11"
          >
            <MessageCircle size={22} aria-hidden="true" />
            Pedir orçamento no WhatsApp
          </a>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-on-field-2">
            {[`${business.address.district}, ${business.address.city}`, "Seg a Sáb, 8h30 às 18h", "Orçamento sem compromisso"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <figure className="entra entra-2 relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden border border-on-field-rule/60 bg-field-deep md:aspect-[3/4]">
            <Image
              src="/images/galeria/vestido-debutante-amarelo.jpg"
              alt="Vestido de debutante amarelo com saia ampla e flores"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          {/* filete dourado deslocado, como uma bainha marcada */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-2 h-full w-full border-r-4 border-b-4 border-gold md:-right-3 md:-bottom-3"
          />
        </figure>
      </div>
    </section>
  );
}
