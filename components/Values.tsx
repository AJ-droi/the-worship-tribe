import { values } from "@/content/site";

export default function Values() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center reveal">
          <h2>{values.title}</h2>
        </div>
        <div className="values">
          {values.items.map((v, i) => (
            <div key={v.name} className="value reveal">
              <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.name}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
