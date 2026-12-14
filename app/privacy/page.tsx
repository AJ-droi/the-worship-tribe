import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy" };

// Draft wording for the client to review before launch.
export default function Privacy() {
  return (
    <>
      <Nav solid />
      <main id="main" className="section legal">
        <div className="container narrow">
          <h1>Privacy Policy</h1>
          <p>This page explains how {site.name} handles information you share through this website.</p>
          <h2>Prayer requests</h2>
          <p>When you send a prayer request, it is emailed directly to our prayer team. It is not published and is not stored on this website. Your name and email address are optional. We only contact you about your request if you tick the box giving us permission.</p>
          <p>Prayer requests are treated as confidential and shared only with the members of our prayer team who pray for them. Please avoid including more personal or sensitive detail than you need to, particularly about other people.</p>
          <h2>Your rights</h2>
          <p>You can ask us what information we hold about you, or ask us to delete it, at any time{site.email ? <> by emailing <a href={`mailto:${site.email}`}>{site.email}</a></> : null}.</p>
          <h2>Cookies</h2>
          <p>This website does not use advertising or tracking cookies. The map on our contact section is provided by Google Maps, which may set its own cookies when it loads.</p>
          <p><a href="/">← Back to home</a></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
