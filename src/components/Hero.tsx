import Image from "next/image";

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
            priority
            className="mb-9 hidden ring-1 ring-on-field-rule/50 md:block"
          />

          <h1 className="text-[2.6rem] leading-[1.02] font-semibold text-on-field sm:text-6xl lg:text-7xl">
            Vitória Confecções &amp; Serigrafia
          </h1>

          <div className="mt-6 flex items-center gap-4 md:mt-8">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
            <p className="text-lg font-medium text-on-field-2 sm:text-xl">
              A Moda na Sua Medida
            </p>
          </div>

          <a
            href="#contato"
            className="mt-9 inline-flex min-h-13 w-full items-center justify-center bg-gold px-8 text-base font-semibold text-field-deep transition-colors hover:bg-gold-2 sm:w-auto md:mt-11"
          >
            Solicite seu Orçamento
          </a>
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
