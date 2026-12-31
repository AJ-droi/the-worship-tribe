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
            <Photo name="sunday-gathering" className="ratio-16x10" sizes="(max-width: 900px) 100vw, 60vw" />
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
      </div>
    </section>
  );
}
