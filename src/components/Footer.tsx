import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { business } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="border-t border-on-field-rule bg-field-deep pt-14 pb-24 text-on-field md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
        {/* Logo e descrição */}
        <div className="space-y-4">
          <Image
            src="/images/logo.png"
            alt="Vitória Confecções"
            width={64}
            height={64}
            className="ring-1 ring-on-field-rule/50"
          />
          <p className="text-sm leading-relaxed text-on-field-2">
            A Moda na Sua Medida. Qualidade e tradição em cada peça.
          </p>
        </div>

        {/* Links rápidos */}
        <div>
          <h3 className="mb-4 text-base font-semibold text-gold">
            Navegação
          </h3>
          <ul className="space-y-2 text-sm text-on-field-2">
            <li><a href="#sobre" className="transition-colors hover:text-on-field">Sobre</a></li>
            <li><a href="#servicos" className="transition-colors hover:text-on-field">Serviços</a></li>
            <li><a href="#galeria" className="transition-colors hover:text-on-field">Galeria</a></li>
            <li><a href="#localizacao" className="transition-colors hover:text-on-field">Localização</a></li>
            <li><a href="#contato" className="transition-colors hover:text-on-field">Contato</a></li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="mb-4 text-base font-semibold text-gold">
            Contato
          </h3>
          <ul className="space-y-3 text-sm text-on-field-2">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold" />
              <a href={`tel:${business.phone.tel}`} className="transition-colors hover:text-on-field">
                {business.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-gold" />
              <a href={`mailto:${business.email}`} className="break-all transition-colors hover:text-on-field">
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-gold" />
              <span>
                {business.address.street}
                <br />
                {business.address.district}, {business.address.city} - {business.address.state}
              </span>
            </li>
          </ul>
        </div>

        {/* Redes sociais */}
        <div>
          <h3 className="mb-4 text-base font-semibold text-gold">
            Redes Sociais
          </h3>
          <div className="flex gap-4">
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Vitória Confecções"
              className="flex h-11 w-11 items-center justify-center border border-on-field-rule/60 text-on-field-2 transition-colors hover:bg-gold hover:text-field-deep"
            >
              {/* lucide-react v1 nao traz icones de marca; glifo inline */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-5 md:px-8">
        <p className="border-t border-on-field-rule/30 pt-6 text-sm text-on-field-2">
          &copy; 2026 Vitória Confecções & Serigrafia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
