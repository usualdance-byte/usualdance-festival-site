import type { Metadata } from "next";
import Link from "next/link";
import { FESTIVAL_HISTORY } from "@/lib/editions";
import { ABOUT_TEXT, FOUNDER, NEXT_EDITION } from "@/lib/festival-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sobre",
  description:
    "O que é o Usualdance Festival, festival de dança de Votuporanga/SP, sua história desde 2018 e quem o idealizou.",
  path: "/sobre",
});

export default function SobrePage() {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-muted sm:px-6 sm:text-base lg:px-8">
      <h1 className="font-display text-3xl text-white sm:text-4xl">Sobre o Usualdance Festival</h1>
      <p>{ABOUT_TEXT}</p>
      <h2 className="font-display text-2xl text-white">História</h2>
      <p>{FESTIVAL_HISTORY.text}</p>
      <h2 className="font-display text-2xl text-white">Edição 2027</h2>
      <p>
        O festival acontece em {NEXT_EDITION.dateLabel}, na Concha Acústica, em Votuporanga/SP, com
        Mostra Competitiva e Mostra Avaliada.
      </p>
      <h2 className="font-display text-2xl text-white">Idealizador</h2>
      <p>{FOUNDER.bio}</p>
      <p>
        <Link href="/contato" className="font-semibold text-accent underline">
          Fale com a organização
        </Link>
      </p>
    </section>
  );
}
