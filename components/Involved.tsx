import Photo from "./Photo";
import { Check } from "./Icons";
import { involved } from "@/content/site";

export default function Involved() {
  return (
    <section className="banner" id="involved">
      <Photo name="gathering-hall" className="banner-bg" sizes="100vw" />
      <div className="banner-shade" aria-hidden="true" />
      <div className="container banner-inner">
        <div className="reveal">
          <p className="eyebrow gold">{involved.eyebrow}</p>
          <h2>{involved.title}</h2>
          <p>{involved.intro}</p>
        </div>
        <div className="banner-card reveal">
          <p>{involved.listIntro}</p>
          <ul className="checks">
            {involved.points.map((p) => <li key={p}><Check />{p}</li>)}
          </ul>
          <p className="lead-strong">{involved.cta}</p>
          <a href="#contact" className="btn btn-dark">Serve with us</a>
        </div>
      </div>
    </section>
  );
}
