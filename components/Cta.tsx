import Photo from "./Photo";
import { welcome } from "@/content/site";

export default function Cta() {
  return (
    <section className="cta">
      <Photo name="worshipper" className="cta-bg" sizes="100vw" position="center 35%" />
      <div className="cta-shade" aria-hidden="true" />
      <div className="container cta-inner reveal">
        <h2>{welcome.closing}</h2>
        <div className="btn-row center">
          <a href="#gatherings" className="btn btn-light">Plan your visit</a>
          <a href="#prayer" className="btn btn-outline-light">Request prayer</a>
        </div>
      </div>
    </section>
  );
}
