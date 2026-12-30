import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/content/site";

export const metadata: Metadata = { title: "Photo Gallery", description: gallery.intro };

export default function GalleryPage() {
  return (
    <>
      <Nav solid />
      <main id="main" className="section legal">
        <div className="container">
          <p className="eyebrow">{gallery.eyebrow}</p>
          <h1>{gallery.title}</h1>
          <p>{gallery.intro}</p>
          <GalleryGrid photos={gallery.photos} />
          <div className="btn-row">
            <a href="/" className="btn btn-dark">Back to home</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
