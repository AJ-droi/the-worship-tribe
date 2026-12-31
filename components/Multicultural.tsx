import Photo from "./Photo";
import { Globe } from "./Icons";
import { multicultural } from "@/content/site";

export default function Multicultural() {
  return (
    <section className="section section-tint">
      <div className="container split">
        <div className="split-text reveal">
          <p className="eyebrow">{multicultural.eyebrow}</p>
          <h2>{multicultural.title}</h2>
          {multicultural.paragraphs.slice(0, 3).map((p) => <p key={p}>{p}</p>)}
          <div className="callout"><Globe /><p>{multicultural.highlight}</p></div>
          <p>{multicultural.paragraphs[3]}</p>
        </div>
        <div className="split-media stack reveal">
          <Photo name="prayer-group" className="ratio-4x3" />
          <Photo name="love-feast-message" className="ratio-4x3" />
        </div>
      </div>
    </section>
  );
}
