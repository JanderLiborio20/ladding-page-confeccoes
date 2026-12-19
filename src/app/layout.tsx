import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import { localBusinessJsonLd, siteUrl } from "@/lib/business";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vitória Confecções & Serigrafia | Roupas sob medida, uniformes e serigrafia em Manaus",
  description:
    "Confecção sob medida, uniformes para empresas e escolas, serigrafia e ajustes na Compensa, Manaus. Peça seu orçamento pelo WhatsApp.",
  keywords: [
    "confecção sob medida Manaus",
    "serigrafia Manaus",
    "uniformes Manaus",
    "costureira Compensa",
    "Vitória Confecções",
    "consertos e ajustes",
  ],
  alternates: { canonical: "/" },
  // a imagem de compartilhamento vem de app/opengraph-image.jpg (1200×630, leve para o WhatsApp)
  openGraph: {
    title: "Vitória Confecções & Serigrafia — Manaus",
    description: "Roupas sob medida, uniformes e serigrafia. Peça seu orçamento pelo WhatsApp.",
    url: "/",
    siteName: "Vitória Confecções & Serigrafia",
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} antialiased`}>
      <body>
        {children}
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
