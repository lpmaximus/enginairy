/**
 * Página "em breve" do novo Enginairy.
 *
 * COMING_SOON=true  → a home vira a página de espera e as páginas do site
 *                     antigo voltam para ela (redirect temporário, 307).
 * ausente ou outro  → o site antigo segue igual, nada muda.
 *
 * Não é o MAINTENANCE_MODE: aquele manda TUDO para /coming-soon, inclusive
 * /api, e o formulário de e-mail desta página pararia de funcionar.
 *
 * Trocar o valor na Vercel só vale depois de um novo deploy (a home é gerada
 * no build).
 */
export const EM_BREVE = process.env.COMING_SOON === "true";

/** Caminhos (já sem o prefixo de idioma) que seguem abertos com a chave ligada. */
const ABERTOS = [
  "/",
  "/coming-soon",
  "/entrar",
  "/sign-in",
  "/privacidade",
  "/privacy",
  "/termos",
  "/terms",
  "/cookies",
];

export function abertoNaEspera(bare: string): boolean {
  return ABERTOS.includes(bare.replace(/\/+$/, "") || "/");
}
