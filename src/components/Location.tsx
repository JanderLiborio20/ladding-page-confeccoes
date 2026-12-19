import { MapPin, Phone, Mail, Navigation, Clock } from "lucide-react";
import type { ReactNode } from "react";
import { business, mapEmbedUrl, whatsappUrl } from "@/lib/business";

function Linha({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-rule py-5">
      <span className="mt-0.5 shrink-0 text-accent">{icon}</span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-ink">{title}</h3>
        <div className="mt-1 leading-relaxed text-ink-2">{children}</div>
      </div>
    </div>
  );
}

export default function Location() {
  const { address, phone, email } = business;

  return (
    <section id="localizacao" className="scroll-mt-16 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
            Onde Nos Encontrar
          </h2>
          <p className="mt-4 text-lg text-muted">
            Venha nos visitar no ateliê ou chame no WhatsApp — atendemos toda Manaus.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div>
            <div className="border-t-2 border-ink">
              <Linha icon={<MapPin size={20} />} title="Endereço">
                <p>
                  {address.street}
                  <br />
                  {address.district}, {address.city} - {address.state}
                  <br />
                  CEP {address.zip}
                </p>
              </Linha>

              <Linha icon={<Phone size={20} />} title="Telefone">
                <a
                  href={`tel:${phone.tel}`}
                  className="underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {phone.display}
                </a>
              </Linha>

              <Linha icon={<Mail size={20} />} title="E-mail">
                <a
                  href={`mailto:${email}`}
                  className="break-all underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {email}
                </a>
              </Linha>

              <Linha icon={<Clock size={20} />} title="Horário de atendimento">
                <dl className="space-y-1">
                  {business.hours.map((h) => (
                    <div key={h.label} className="flex gap-2">
                      <dt className="min-w-[8.5rem]">{h.label}</dt>
                      <dd
                        className={
                          "closed" in h && h.closed ? "text-muted" : "font-medium text-ink tabular-nums"
                        }
                      >
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Linha>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-accent bg-accent px-6 font-medium text-on-field transition-colors hover:border-accent-2 hover:bg-accent-2"
              >
                <Navigation size={18} aria-hidden="true" />
                Como chegar
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-edge px-6 font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>

          <div className="relative h-80 border border-edge bg-paper-2 lg:h-full lg:min-h-[440px]">
            <iframe
              src={mapEmbedUrl}
              title={`Mapa com a localização de ${business.name}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-1 bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
