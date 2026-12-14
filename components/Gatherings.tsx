import Image from "next/image";
import Photo from "./Photo";
import { Calendar, Clock, Pin } from "./Icons";
import { gatherings } from "@/content/site";

export default function Gatherings() {
  const g = gatherings.main;
  return (
    <section className="section section-dark" id="gatherings">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow gold">{gatherings.eyebrow}</p>
            <h2>{g.title}</h2>
          </div>
        </div>

        <div className="service reveal">
          <div className="service-media">
            <Photo name="worship-team" className="ratio-16x10" sizes="(max-width: 900px) 100vw, 60vw" />
          </div>
          <div className="service-info">
            <ul className="meta">
              <li><Calendar /> Every Sunday</li>
              <li><Clock /> 5:00 pm – 7:00 pm</li>
              <li><Pin /> {g.venue}</li>
            </ul>
            {g.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <div className="btn-row">
              <a href="#contact" className="btn btn-light">Plan your visit</a>
              <a href="#involved" className="btn btn-outline-light">Get involved</a>
            </div>
          </div>
        </div>

        <h3 className="sub-title reveal">{gatherings.othersTitle}</h3>
        <div className="gather-grid">
          {gatherings.others.map((o) => (
            <article key={o.name} className="gather reveal">
              {o.when && <p className="gather-when"><Calendar /> {o.when}</p>}
              <h4>{o.name}</h4>
              <p>{o.text}</p>
              {o.note && <p className="gather-note">{o.note}</p>}
            </article>
          ))}
        </div>

        <div className="flyer reveal">
          <Image src="/images/sunday-flyer.jpg" alt="Flyer: Join us every Sunday evening, 5pm to 7pm, at Baby People, 3 Forman Street, DE1 1JQ" width={1080} height={1335} sizes="(max-width: 768px) 100vw, 360px" />
          <div>
            <p className="eyebrow gold">Join us</p>
            <p className="flyer-big">Every Sunday evening.<br />Come as you are.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
