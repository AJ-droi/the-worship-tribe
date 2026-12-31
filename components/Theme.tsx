import Image from "next/image";
import { theme } from "@/content/site";

export default function Theme() {
  return (
    <section className="section section-dark" id="theme">
      <div className="container theme">
        <div className="theme-poster reveal">
          <Image src={theme.poster} alt={theme.posterAlt} width={1200} height={1599} sizes="(max-width: 900px) 100vw, 440px" />
        </div>
        <div className="reveal">
          <p className="eyebrow gold">{theme.eyebrow}</p>
          <h2>{theme.title}</h2>
          <blockquote className="theme-verse">
            <p>&ldquo;{theme.verse}&rdquo;</p>
            <cite>{theme.reference}</cite>
          </blockquote>
          <div className="btn-row">
            <a href="#gatherings" className="btn btn-light">Plan your visit</a>
          </div>
        </div>
      </div>
    </section>
  );
}
