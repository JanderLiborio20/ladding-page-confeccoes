import Image from "next/image";

const works = [
  {
    src: "/images/galeria/vestido-vermelho-renda.jpg",
    alt: "Vestido vermelho de festa com renda e mangas em tule",
  },
  {
    src: "/images/galeria/vestido-vermelho-renda-costas.jpg",
    alt: "Costas do vestido vermelho com detalhes em renda aplicada",
  },
  {
    src: "/images/galeria/vestido-debutante-amarelo.jpg",
    alt: "Vestido de debutante amarelo com saia ampla e flores",
  },
  {
    src: "/images/galeria/vestido-natalino.jpg",
    alt: "Vestido natalino vermelho e branco com capa e cinto",
  },
  {
    src: "/images/galeria/conjunto-rose.jpg",
    alt: "Conjunto rosé de camisa cropped e calça de alfaiataria",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-16 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
          Nossos Trabalhos
        </h2>

        {/* a primeira peça ocupa a largura (celular) ou duas linhas (computador) */}
        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
          {works.map((work, i) => (
            <li
              key={work.src}
              className={
                i === 0
                  ? "relative col-span-2 aspect-[4/5] overflow-hidden bg-paper-2 md:col-span-1 md:row-span-2 md:aspect-auto"
                  : "relative aspect-[3/4] overflow-hidden bg-paper-2"
              }
            >
              <Image
                src={work.src}
                alt={work.alt}
                fill
                sizes={
                  i === 0
                    ? "(min-width: 768px) 33vw, 100vw"
                    : "(min-width: 768px) 33vw, 50vw"
                }
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
