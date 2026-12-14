import Photo from "./Photo";
import { hero } from "@/content/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Photo name="worship-standing" className="hero-bg" sizes="100vw" priority />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        <p className="hero-kicker">{hero.kicker}</p>
        <h1>{hero.title}</h1>
        <p className="hero-body">{hero.body}</p>
        <p className="hero-note">{hero.note}</p>
        <div className="btn-row center">
          {hero.buttons.map((b) => (
            <a key={b.label} href={b.href} className={b.primary ? "btn btn-light" : "btn btn-outline-light"}>{b.label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
