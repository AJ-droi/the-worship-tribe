import Photo from "./Photo";
import PrayerForm from "./PrayerForm";
import { prayer } from "@/content/site";

export default function Prayer() {
  return (
    <section className="section section-tint" id="prayer">
      <div className="container split top">
        <div className="split-text reveal">
          <p className="eyebrow">{prayer.eyebrow}</p>
          <h2>{prayer.title}</h2>
          {prayer.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <Photo name="prayer-group" className="ratio-4x3 prayer-photo" />
        </div>
        <div className="reveal">
          <PrayerForm />
        </div>
      </div>
    </section>
  );
}
