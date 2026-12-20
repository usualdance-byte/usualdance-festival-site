import { WHATSAPP_GROUP_URL } from "./site";

// Conteúdo extraído da edição 2026 (festival.usualdance.com), reescrito
// para tom de retrospectiva/captação — não é mais uma página de inscrição ativa.

export const LAST_EDITION = {
  date: "11 de julho de 2026",
  year: "2026",
};

export const NEXT_EDITION = {
  name: "Usualdance Festival 2027",
  dateLabel: "17 de julho de 2027",
  date: "2027-07-17",
};

export const HERO_SLIDES = [
  {
    src: "/images/festival-hero-mostra-competitiva.webp",
    alt: "Grupo de dança no palco da Concha Acústica no Usualdance Festival 2026, em Votuporanga/SP",
    position: "50% 35%",
  },
  {
    src: "/images/festival-foto-14.webp",
    alt: "Bailarinas de vestido vermelho dançando com fitas no Usualdance Festival 2026",
    position: "50% 40%",
  },
  {
    src: "/images/festival-foto-20.webp",
    alt: "Três bailarinas de balé clássico no palco do Usualdance Festival 2026",
    position: "50% 30%",
  },
  {
    src: "/images/festival-foto-09.webp",
    alt: "Solo de dançarina sob o foco de luz no Usualdance Festival 2026",
    position: "50% 30%",
  },
  {
    src: "/images/festival-foto-07.webp",
    alt: "Grupo com saias floridas em apresentação no Usualdance Festival 2026",
    position: "50% 45%",
  },
];

export const FOUNDER = {
  name: "Ticko Bboy",
  role: "Idealizador do Usualdance Festival",
  photo: "ticko-bboy",
  bio:
    "Há mais de 25 anos na cultura hip hop, Ticko Bboy é artista, empreendedor e mentor de " +
    "empresas e artistas — levou a dança brasileira a palcos no Brasil, Portugal, Equador, " +
    "França e Argentina. Fundador da Usualdance, criou o Usualdance Festival para dar às " +
    "escolas e estúdios de dança de Votuporanga e região um palco à altura do trabalho que " +
    "fazem o ano inteiro.",
};

export const ABOUT_TEXT =
  'O Usualdance Festival é um festival de dança de Votuporanga/SP que combina ' +
  "mostras avaliadas pedagogicamente com competições por ranking de notas. " +
  "Reúne bailarinos das modalidades Danças Urbanas, Dança Clássica, " +
  "Jazz/Contemporâneo, K-Pop e Estilo Livre, divididos por categoria de idade " +
  "(Infantil, Júnior e Avançado), avaliados em Técnica, Performance, " +
  "Musicalidade, Figurino e Composição.";

export const STYLES = [
  "Dança Clássica",
  "Danças Urbanas",
  "Estilo Livre",
  "Jazz/Contemporâneo",
  "K-Pop",
];

export const AGE_CATEGORIES = [
  { label: "Infantil", range: "7 a 11 anos" },
  { label: "Júnior", range: "12 a 15 anos" },
  { label: "Avançado", range: "16 anos+" },
];

export const JUDGING_CRITERIA = [
  "Técnica",
  "Performance",
  "Musicalidade",
  "Figurino",
  "Composição",
];

export const JUDGES = [
  {
    name: "Daniela Morais",
    role: "Jurada",
    photo: "jurado-daniela-morais",
    bio: "Bailarina, professora e coreógrafa, atua na formação de crianças e adolescentes há mais de uma década.",
    specialties: ["Dança Clássica", "Estilo Livre", "Jazz/Contemporâneo"],
  },
  {
    name: "Jonathan Lupe",
    role: "Jurado · Professor",
    photo: "jurado-jonathan-lupe",
    bio: "Bailarino, coreógrafo, diretor e produtor artístico. Com 25 anos de experiência, construiu uma carreira marcada pela versatilidade.",
    specialties: [
      "Dança Clássica",
      "Estilo Livre",
      "Jazz/Contemporâneo",
      "Jazz Funk",
    ],
  },
  {
    name: "Sarah Tinel",
    role: "Jurada",
    photo: "jurado-sarah-tinel",
    bio: "Especialista em K-Pop e danças urbanas, fundou o evento KFV em Votuporanga. Diretora cênica com curso superior em Dança.",
    specialties: ["Danças Urbanas", "K-Pop", "Dança Clássica"],
  },
  {
    name: "Victor Big",
    role: "Jurado · Professor",
    photo: "jurado-victor-big",
    bio: "Dançarino, coreógrafo e pesquisador em Danças Urbanas. Artista atuante na cultura Hip Hop, com trajetória na criação artística autoral e educação.",
    specialties: ["Estilo Livre", "Danças Urbanas", "K-Pop", "Hip Hop"],
  },
];

export const AWARD_HIGHLIGHTS = [
  {
    title: "Melhor Bailarino(a)",
    winner: "Mariana Santos Ribeiro",
    group: "Escalada Ballet Escola de Dança",
  },
  {
    title: "Melhor Coreógrafo(a)",
    winner: "Lairton Conrado Júnior",
    group: "L7 Estúdio de Artes",
  },
  {
    title: "Maior Nota do Festival",
    winner: "Sem Mandamentos",
    group: "Escalada Ballet Escola de Dança",
  },
  {
    title: "Troféu Voto Popular",
    winner: "No Balanço do Carimbó",
    group: "Studio de Dança Grazieli Baldan",
  },
];

export const EDITION_STATS = [
  { value: "+130", label: "Bailarinos" },
  { value: "+140 mil", label: "Pessoas alcançadas" },
  { value: "R$ 2.100", label: "Em prêmios" },
];

export const FAQ_ITEMS = [
  {
    question: "Quando será a próxima edição do Usualdance Festival?",
    answer:
      "O Usualdance Festival 2027 acontece em 17 de julho de 2027. Entre no grupo do WhatsApp para ser avisado(a) das novidades.",
    linkText: "grupo do WhatsApp",
    linkHref: WHATSAPP_GROUP_URL,
  },
  {
    question: "Onde acontece o festival?",
    answer:
      'Na Concha Acústica "Prof. Geraldo Alves Machado", em Votuporanga/SP.',
  },
  {
    question: "Qual é o formato da edição 2027?",
    answer: "O festival terá Mostra Competitiva e Mostra Avaliada.",
  },
  {
    question: "Quais modalidades de dança participam?",
    answer:
      "Danças Urbanas, Dança Clássica, Jazz/Contemporâneo, K-Pop e Estilo Livre, com categorias divididas por idade (Infantil, Júnior e Avançado).",
  },
  {
    question: "Como funciona a premiação?",
    answer: "A premiação da edição 2027 será divulgada no regulamento.",
  },
];
