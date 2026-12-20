import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { EMAIL, PHONE_DISPLAY, SOCIAL, VENUE, WHATSAPP_GERAL, WHATSAPP_GROUP_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contato",
  description:
    "Fale com a organização do Usualdance Festival, em Votuporanga/SP: WhatsApp, e-mail, grupo de avisos e redes sociais.",
  path: "/contato",
});

const LINKS = [
  { label: `WhatsApp: ${PHONE_DISPLAY}`, href: WHATSAPP_GERAL },
  { label: `E-mail: ${EMAIL}`, href: `mailto:${EMAIL}` },
  { label: "Grupo de avisos no WhatsApp", href: WHATSAPP_GROUP_URL },
  { label: "Instagram", href: SOCIAL.instagram },
  { label: "TikTok", href: SOCIAL.tiktok },
  { label: "YouTube", href: SOCIAL.youtube },
];

export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-muted sm:px-6 sm:text-base lg:px-8">
      <h1 className="font-display text-3xl text-white sm:text-4xl">Contato</h1>
      <p>
        Fale com a organização do Usualdance Festival para tirar dúvidas sobre a próxima edição,
        sobre a participação de escolas, estúdios, grupos e bailarinos independentes ou sobre os
        seus dados cadastrados no site.
      </p>
      <ul className="space-y-3">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="font-semibold text-accent underline hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <h2 className="font-display text-2xl text-white">Local do festival</h2>
      <p>
        {VENUE.name}, {VENUE.street}, {VENUE.neighborhood}, {VENUE.city}/{VENUE.state}, CEP{" "}
        {VENUE.zip}. Este é o local do evento, não um endereço de atendimento.
      </p>
      <p>
        As inscrições e o regulamento da edição 2027 ainda não foram divulgados. Para ser avisado,
        entre no grupo do WhatsApp.
      </p>
    </section>
  );
}
