import {
  ABOUT_TEXT,
  AWARD_HIGHLIGHTS,
  EDITION_STATS,
  FAQ_ITEMS,
  FOUNDER,
  JUDGES,
  LAST_EDITION,
  NEXT_EDITION,
} from "./festival-data";
import { FESTIVAL_HISTORY } from "./editions";
import { EMAIL, PHONE_DISPLAY, SITE_URL, VENUE, WHATSAPP_GROUP_URL } from "./site";

const CONTACT = `## Contato
- E-mail: ${EMAIL}
- WhatsApp: ${PHONE_DISPLAY}
- Grupo de avisos: ${WHATSAPP_GROUP_URL}`;

// Versão Markdown de cada página do sitemap (chave = caminho).
export const MD_PAGES: Record<string, string> = {
  "/": `# Usualdance Festival

${NEXT_EDITION.name}: ${NEXT_EDITION.dateLabel}, ${VENUE.name}, Votuporanga/SP. O festival terá Mostra Competitiva e Mostra Avaliada.

## Perguntas frequentes
${FAQ_ITEMS.filter((i) => !i.question.startsWith("Quais modalidades"))
  .map((i) => `### ${i.question}\n${i.answer}`)
  .join("\n\n")}

${CONTACT}
`,
  "/sobre": `# Sobre o Usualdance Festival

${ABOUT_TEXT}

## História
${FESTIVAL_HISTORY.text}

## Idealizador
${FOUNDER.bio}

${CONTACT}
`,
  "/contato": `# Contato

${CONTACT}

Local do festival: ${VENUE.name}, ${VENUE.street}, ${VENUE.city}/${VENUE.state}.
`,
  "/ultima-edicao": `# Última edição (${LAST_EDITION.date})

## Números
${EDITION_STATS.map((s) => `- ${s.value} ${s.label}`).join("\n")}

## Jurados de ${LAST_EDITION.year}
${JUDGES.map((j) => `- ${j.name}: ${j.specialties.join(", ")}`).join("\n")}

## Premiação
${AWARD_HIGHLIGHTS.map((a) => `- ${a.title}: ${a.winner} (${a.group})`).join("\n")}

${CONTACT}
`,
  "/galeria": `# Galeria

${FESTIVAL_HISTORY.text}

Fotos e vídeos em ${SITE_URL}/galeria

${CONTACT}
`,
  "/politica-de-privacidade": `# Política de Privacidade

O site coleta nome, e-mail e WhatsApp de quem quer receber informações sobre a próxima edição, com consentimento no cadastro. Os dados ficam em banco próprio, são usados apenas para contato sobre o festival e não são compartilhados com terceiros para marketing. A exclusão pode ser pedida pelo e-mail ${EMAIL}.
`,
};

export const MD_NOT_FOUND = `# Página não encontrada

- [Início](${SITE_URL}/)
- [Guia para assistentes](${SITE_URL}/llms.txt)
- [Mapa do site](${SITE_URL}/sitemap.xml)
- Contato: ${EMAIL}
`;
