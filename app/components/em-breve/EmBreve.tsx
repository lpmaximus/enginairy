/* eslint-disable @next/next/no-img-element */
import localFont from "next/font/local";
import type { Locale } from "@/src/i18n/routing";
import ListaEspera from "./ListaEspera";
import TrocaIdioma from "./TrocaIdioma";
import { TEXTOS } from "./textos";
import css from "./em-breve.module.css";

const figtree = localFont({ src: "../../fonts/figtree.woff2", weight: "300 900", display: "swap" });

export default function EmBreve({ locale }: { locale: Locale }) {
  const t = TEXTOS[locale];
  return (
    <div className={`${css.pagina} ${figtree.className}`}>
      <header className={css.topo}>
        <img src="/em-breve/enginairy.svg" alt="Enginairy" width={671} height={188} className={css.marca} />
        <TrocaIdioma locale={locale} />
      </header>

      <div className={css.meio}>
        <h1 className={css.titulo}>
          {t.titulo} <span>{t.breve}</span>
        </h1>
        <div className={css.chamada}>
          <p className={css.sub}>{t.sub}</p>
          <ListaEspera locale={locale} />
        </div>
      </div>

      <ul className={css.apps}>
        {t.apps.map((a) => (
          <li key={a.id} className={css.app}>
            <img src={`/em-breve/${a.id}.webp`} alt={a.alt} width={760} height={520} className={css.foto} />
            <img src={`/em-breve/l2n-${a.id}.svg`} alt={a.nome} className={css.logo} />
            <p>{a.texto}</p>
          </li>
        ))}
      </ul>

      <footer className={css.rodape}>
        <p>
          <b>{t.dono}</b> CNPJ 70.399.357/0001-70
        </p>
        <p className={css.contatos}>
          <a href="mailto:contato@l2techs.com">contato@l2techs.com</a>
          <a href="https://wa.me/5531998536281">WhatsApp (31) 99853-6281</a>
          <a href="https://l2techs.com">l2techs.com</a>
        </p>
      </footer>
    </div>
  );
}
