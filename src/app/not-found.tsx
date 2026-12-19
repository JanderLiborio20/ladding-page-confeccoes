import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/business";

export default function NotFound() {
  return (
    <main className="campo flex min-h-dvh items-center">
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <p className="text-6xl font-semibold text-gold">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-on-field">Esta página não existe</h1>
        <p className="mt-3 text-on-field-2">O link pode estar errado ou a página mudou de lugar.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex min-h-12 items-center justify-center bg-gold px-6 font-semibold text-field-deep hover:bg-gold-2">
            Voltar ao início
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-gold px-6 font-semibold text-on-field hover:bg-field-deep"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
