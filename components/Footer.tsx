import Image from "next/image";
import Socials from "./Socials";
import { contact, nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/logo-full.png" alt={site.name} width={139} height={120} />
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
          <p>{contact.venue}</p>
          <p>{contact.service}</p>
          {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="/privacy">Privacy Policy</a>
      </div>
    </footer>
  );
}
