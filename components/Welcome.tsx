import Photo from "./Photo";
import { welcome } from "@/content/site";

export default function Welcome() {
  return (
    <section className="section">
      <div className="container split">
        <div className="split-text reveal">
          <h2>{welcome.title}</h2>
          {welcome.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className="lead-strong">{welcome.closing}</p>
          <a href="#gatherings" className="btn btn-dark">Plan your visit</a>
        </div>
        <div className="split-media reveal">
          <Photo name="sunday-gathering" className="ratio-4x3" />
        </div>
      </div>
    </section>
  );
}
