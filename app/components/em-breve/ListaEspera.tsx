"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/src/lib/analytics";
import type { Locale } from "@/src/i18n/routing";
import { TEXTOS } from "./textos";
import css from "./em-breve.module.css";

type Estado = "livre" | "enviando" | "ok" | "erroEmail" | "erroRede";

/** Grava em /api/waitlist; os e-mails aparecem no painel, em Mensagens. */
export default function ListaEspera({ locale }: { locale: Locale }) {
  const t = TEXTOS[locale];
  const [estado, setEstado] = useState<Estado>("livre");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    setEstado("enviando");
    try {
      const r = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: `em-breve-${locale}` }),
      });
      if (r.ok) {
        trackEvent("waitlist_submit", { locale });
        setEstado("ok");
      } else setEstado(r.status === 400 ? "erroEmail" : "erroRede");
    } catch {
      setEstado("erroRede");
    }
  }

  return (
    <div className={css.lista}>
      {estado === "ok" ? (
        <p className={css.ok} role="status">
          {t.ok}
        </p>
      ) : (
        <form className={css.form} onSubmit={enviar}>
          <label className={css.rotulo} htmlFor="em-breve-email">
            {t.email}
          </label>
          <div className={css.linha}>
            <input
              id="em-breve-email"
              name="email"
              type="email"
              required
              maxLength={255}
              autoComplete="email"
              className={css.campo}
              aria-describedby="em-breve-aviso"
              aria-invalid={estado === "erroEmail"}
            />
            <button className={css.botao} disabled={estado === "enviando"}>
              {estado === "enviando" ? t.enviando : t.botao}
            </button>
          </div>
          <p id="em-breve-aviso" className={css.erro} role="alert">
            {estado === "erroEmail" ? t.erroEmail : estado === "erroRede" ? t.erroRede : ""}
          </p>
        </form>
      )}
      <p className={css.nota}>{t.nota}</p>
    </div>
  );
}
