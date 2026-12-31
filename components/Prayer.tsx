import Image from "next/image";
import PrayerForm from "./PrayerForm";
import { prayer, site } from "@/content/site";

export default function Prayer() {
  return (
    <section className="section section-tint" id="prayer">
      <div className="container split top">
        <div className="split-text reveal">
          <p className="eyebrow">{prayer.eyebrow}</p>
          <h2>{prayer.title}</h2>
          {prayer.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="prayer-logo">
            <Image src="/logo-full.png" alt={`${site.name} logo`} width={278} height={239} />
          </div>
        </div>
        <div className="reveal">
          <PrayerForm />
        </div>
      </div>
    </section>
  );
}
