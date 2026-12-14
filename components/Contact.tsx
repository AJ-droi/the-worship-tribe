import { Clock, Mail, Pin } from "./Icons";
import Socials from "./Socials";
import { contact, site } from "@/content/site";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container split top">
        <div className="split-text reveal">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2>{contact.title}</h2>
          <p>{contact.body}</p>
          <ul className="contact-list">
            <li><Pin /><div><strong>{contact.venueTitle}</strong><span>{contact.venue}</span></div></li>
            <li><Clock /><div><strong>{contact.serviceTitle}</strong><span>{contact.service}</span></div></li>
            {site.email && (
              <li><Mail /><div><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div></li>
            )}
          </ul>
          <Socials className="socials dark" />
        </div>
        <div className="map reveal">
          <iframe
            title={`Map: ${contact.venue}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="btn btn-dark" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
    </section>
  );
}
