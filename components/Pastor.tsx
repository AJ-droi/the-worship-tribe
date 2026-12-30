import Image from "next/image";
import { Check } from "./Icons";
import { pastor } from "@/content/site";

export default function Pastor() {
  const { vision, ministry } = pastor;
  return (
    <section className="section section-tint pastor" id="pastor">
      <div className="container split reverse">
        <div className="split-text reveal">
          <p className="eyebrow">{pastor.eyebrow}</p>
          <h2>{pastor.title}</h2>
          {pastor.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="split-media reveal">
          <div className="photo ratio-4x5">
            <Image src={pastor.photo} alt="Rev. Seyi Israel smiling and holding a microphone at the lectern" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </div>

      <div className="container vm">
        <div className="vm-card vm-vision reveal">
          <h3>{vision.title}</h3>
          {vision.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="vm-card reveal">
          <h3>{ministry.title}</h3>
          {ministry.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p>{ministry.intro}</p>
          <ul className="checks">
            {ministry.points.map((p) => <li key={p.name}><Check /><span><strong>{p.name}:</strong> {p.text}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
