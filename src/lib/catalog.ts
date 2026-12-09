/* Interesses e objetivos oferecidos no onboarding e no perfil */
export const INTERESTS = [
  "Conhecer Jesus",
  "Estudo bíblico",
  "Oração",
  "Ansiedade e paz",
  "Esperança",
  "Perdão",
  "Família",
  "Sabedoria",
  "Propósito",
  "Louvor",
  "História bíblica",
  "Liderança",
] as const;

export const GOALS = [
  "Criar o hábito diário",
  "Ler a Bíblia toda",
  "Entender melhor o que leio",
  "Orar com mais constância",
  "Conhecer a vida de Jesus",
  "Aplicar a Palavra no dia a dia",
] as const;

export const CONTENT_TYPE_LABEL: Record<string, string> = { texto: "Texto", audio: "Áudio", video: "Vídeo", imagem: "Imagem" };
export const ROLE_LABEL: Record<string, string> = { superadmin: "Superadministrador", admin: "Administrador", user: "Usuário" };

/* Atalhos para o guia bíblico (módulo preservado do app original) */
export const GUIDE_SHORTCUTS = [
  { href: "/#/biblia", label: "Bíblia", desc: "Leia a NVI capítulo a capítulo", icon: "book" },
  { href: "/#/historia-de-jesus", label: "História de Jesus", desc: "Do nascimento à ressurreição", icon: "cross" },
  { href: "/#/jesus", label: "Jesus nas Escrituras", desc: "Jesus em cada livro", icon: "scroll" },
  { href: "/#/oracoes", label: "Orações e Salmos", desc: "Ore com a Bíblia", icon: "hand" },
  { href: "/#/vida-com-deus", label: "Vida com Deus", desc: "Estudos para o dia a dia", icon: "heart" },
  { href: "/#/atlas", label: "Atlas Bíblico", desc: "Lugares e jornadas", icon: "compass" },
] as const;
