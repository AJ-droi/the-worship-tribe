import Photo from "./Photo";
import { Check } from "./Icons";
import { about } from "@/content/site";

export default function About() {
  return (
    <section className="section section-tint" id="about">
      <div className="container split reverse">
        <div className="split-text reveal">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2>{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className="lead-strong">{about.closing}</p>
        </div>
        <div className="split-media reveal">
          <Photo name="welcome-conversation" className="ratio-4x5" />
        </div>
      </div>

      <div className="container vm">
        <div className="vm-card vm-vision reveal">
          <h3>{about.vision.title}</h3>
          <p className="vm-quote">{about.vision.body}</p>
        </div>
        <div className="vm-card reveal">
          <h3>{about.mission.title}</h3>
          <p>{about.mission.intro}</p>
          <ul className="checks">
            {about.mission.points.map((p) => <li key={p}><Check />{p}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
