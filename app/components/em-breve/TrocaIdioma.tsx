"use client";

import type { Locale } from "@/src/i18n/routing";
import { TEXTOS } from "./textos";
import css from "./em-breve.module.css";

/** Grava a escolha no cookie antes de navegar: sem ele, quem está fora do
 *  Brasil clicaria em "Português" e o proxy devolveria para /en. */
export default function TrocaIdioma({ locale }: { locale: Locale }) {
  const { outro } = TEXTOS[locale];
  return (
    <a
      className={css.idioma}
      href={outro.href}
      hrefLang={outro.cookie === "pt" ? "pt-BR" : "en"}
      lang={outro.cookie === "pt" ? "pt-BR" : "en"}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${outro.cookie}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {outro.rotulo}
    </a>
  );
}
