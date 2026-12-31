import type { Locale } from "@/src/i18n/routing";

export const TEXTOS: Record<
  Locale,
  {
    meta: { title: string; description: string };
    titulo: string;
    breve: string;
    sub: string;
    email: string;
    botao: string;
    enviando: string;
    ok: string;
    erroEmail: string;
    erroRede: string;
    nota: string;
    outro: { rotulo: string; href: string; cookie: Locale };
    apps: { id: "connect" | "fem" | "flow" | "data"; nome: string; texto: string; alt: string }[];
    dono: string;
  }
> = {
  pt: {
    meta: {
      title: "Enginairy: aplicativos de engenharia, em breve",
      description:
        "Ligações metálicas, elementos finitos, tubulação e controle de projetos, no navegador. Deixe seu e-mail e avisamos no lançamento.",
    },
    titulo: "Engenharia que mostra a conta.",
    breve: "Em breve.",
    sub: "Aplicativos no navegador, sobre motores de cálculo que nós mesmos desenvolvemos. Deixe seu e-mail e avisamos no lançamento.",
    email: "Seu e-mail",
    botao: "Avise-me",
    enviando: "Enviando",
    ok: "Pronto. Avisamos você no lançamento.",
    erroEmail: "Confira o e-mail e tente de novo.",
    erroRede: "Não conseguimos salvar agora. Tente de novo ou escreva para contato@l2techs.com.",
    nota: "A L2techs usa seu e-mail só para avisar do lançamento. Para sair da lista, escreva para contato@l2techs.com.",
    outro: { rotulo: "English", href: "/en", cookie: "en" },
    apps: [
      { id: "connect", nome: "L2N-Connect", texto: "Ligações metálicas", alt: "Mapa de tensões em uma ligação de viga e pilar" },
      { id: "fem", nome: "L2N-FEM", texto: "Análise por elementos finitos", alt: "Plataforma de aço com mapa de tensões" },
      { id: "flow", nome: "L2N-Flow", texto: "Tubulação e escoamento", alt: "Estação de bombeamento com a pressão em cores" },
      { id: "data", nome: "L2N-Data", texto: "Controle de projetos", alt: "Cronograma com caminho crítico e linha de base" },
    ],
    dono: "A Enginairy e seus aplicativos são da L2techs.",
  },
  en: {
    meta: {
      title: "Enginairy: engineering apps, coming soon",
      description:
        "Steel connections, finite elements, piping and project control, in your browser. Leave your email and we will tell you when we launch.",
    },
    titulo: "Engineering that shows its work.",
    breve: "Coming soon.",
    sub: "Browser apps built on calculation engines we develop ourselves. Leave your email and we will tell you when we launch.",
    email: "Your email",
    botao: "Notify me",
    enviando: "Sending",
    ok: "Done. We will email you when we launch.",
    erroEmail: "Check the email address and try again.",
    erroRede: "We could not save it right now. Try again or write to contato@l2techs.com.",
    nota: "L2techs uses your email only to announce the launch. To leave the list, write to contato@l2techs.com.",
    outro: { rotulo: "Português", href: "/", cookie: "pt" },
    apps: [
      { id: "connect", nome: "L2N-Connect", texto: "Steel connections", alt: "Stress map of a beam to column connection" },
      { id: "fem", nome: "L2N-FEM", texto: "Finite element analysis", alt: "Steel platform with a stress map" },
      { id: "flow", nome: "L2N-Flow", texto: "Piping and flow", alt: "Pump station colored by pressure" },
      { id: "data", nome: "L2N-Data", texto: "Project control", alt: "Schedule with critical path and baseline" },
    ],
    dono: "Enginairy and its apps belong to L2techs.",
  },
};
