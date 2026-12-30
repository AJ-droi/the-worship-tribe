import Photo from "./Photo";
import { Arrow, Play } from "./Icons";
import { media } from "@/content/site";

export default function Media() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">{media.eyebrow}</p>
            <h2>{media.title}</h2>
          </div>
        </div>
        <div className="media-grid">
          {media.items.map((m, i) => {
            const inner = (
              <>
                <div className="media-thumb">
                  <Photo name={m.image} className="ratio-4x3" sizes="(max-width: 768px) 100vw, 25vw" />
                  {i === 0 && <span className="play" aria-hidden="true"><Play /></span>}
                </div>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
                <span className="text-link">{m.href ? <>Explore <Arrow /></> : "Coming soon"}</span>
              </>
            );
            const external = m.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
            return m.href ? (
              <a key={m.name} href={m.href} className="media-card reveal" {...external}>{inner}</a>
            ) : (
              <div key={m.name} className="media-card reveal">{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
