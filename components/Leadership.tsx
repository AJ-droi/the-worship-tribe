import Image from "next/image";
import { leadership } from "@/content/site";

const initials = (n: string) => n.replace(/^(Rev\.|Pastor)\s*/, "").split(" ").map((w) => w[0]).join("").slice(0, 2);

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">{leadership.eyebrow}</p>
            <h2>{leadership.title}</h2>
          </div>
        </div>
        <div className="leaders">
          {leadership.people.map((p) => (
            <article key={p.name} className="leader reveal">
              <div className="leader-photo">
                {p.photo ? (
                  <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(max-width: 560px) 100vw, 400px" />
                ) : (
                  // TODO: replace with a portrait (set `photo` in content/site.ts)
                  <span className="leader-initials" aria-hidden="true">{initials(p.name)}</span>
                )}
              </div>
              <div className="leader-body">
                <h3>{p.name}</h3>
                <p className="leader-role">{p.role}</p>
                {p.bio && <p>{p.bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
