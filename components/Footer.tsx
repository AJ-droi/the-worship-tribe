import Image from "next/image";
import Socials from "./Socials";
import { contact, nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/logo-full.png" alt={site.name} width={278} height={239} />
          <p>{site.tagline}</p>
          <Socials />
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            <li><a href="/#prayer">Prayer Requests</a></li>
          </ul>
        </nav>
        <div>
          <h3>Visit us</h3>
          <ul>
            {contact.addressLines.map((l) => <li key={l}>{l}</li>)}
            <li className="footer-gap">{contact.service}</li>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="/privacy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
