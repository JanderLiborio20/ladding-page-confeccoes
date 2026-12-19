import Image from "next/image";

export default function About() {
  return (
    <section id="sobre" className="scroll-mt-16 bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-16 md:px-8">
        <div className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
            <Image
              src="/images/galeria/vestido-natalino.jpg"
              alt="Vestido natalino vermelho e branco com capa e cinto"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-1 bg-gold" />
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">Sobre Nós</h2>
          <div className="mt-6 max-w-xl space-y-5 border-t-2 border-ink pt-6 text-lg leading-relaxed text-ink-2">
            <p>
              A <strong className="font-semibold text-accent">Vitória Confecções &amp; Serigrafia</strong> é
              referência em confecção sob medida e serigrafia de alta qualidade. Com anos de
              experiência no mercado, entregamos peças que combinam estilo, conforto e
              durabilidade.
            </p>
            <p>
              Nosso compromisso é oferecer a moda na sua medida — cada peça é produzida com
              atenção aos detalhes e materiais de primeira linha, garantindo a satisfação de
              cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
