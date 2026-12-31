import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Theme from "@/components/Theme";
import Ministries from "@/components/Ministries";
import About from "@/components/About";
import Values from "@/components/Values";
import Gatherings from "@/components/Gatherings";
import GalleryPreview from "@/components/GalleryPreview";
import Leadership from "@/components/Leadership";
import Pastor from "@/components/Pastor";
import Multicultural from "@/components/Multicultural";
import Involved from "@/components/Involved";
import Media from "@/components/Media";
import Prayer from "@/components/Prayer";
import Contact from "@/components/Contact";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { contact, site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: site.name,
  description: site.description,
  url: site.url,
  address: { "@type": "PostalAddress", streetAddress: "Baby People, 3 Forman Street", addressLocality: "Derby", postalCode: "DE1 1JQ", addressCountry: "GB" },
  event: { "@type": "Event", name: "Sunday Night Service", eventSchedule: { "@type": "Schedule", byDay: "https://schema.org/Sunday", startTime: "17:00", endTime: "19:00", repeatFrequency: "P1W" }, location: contact.venue },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Theme />
        <Welcome />
        <About />
        <Values />
        <Ministries />
        <Multicultural />
        <Gatherings />
        <GalleryPreview />
        <Leadership />
        <Pastor />
        <Involved />
        <Media />
        <Prayer />
        <Contact />
        <Cta />
      </main>
      <Footer />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
