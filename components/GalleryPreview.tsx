import GalleryFolders from "./GalleryFolders";
import { Arrow } from "./Icons";
import { gallery } from "@/content/site";

// Home-page gallery section.
export default function GalleryPreview() {
  return (
    <section className="section section-tint" id="gallery">
      <div className="container">
        <div className="section-head gallery-head reveal">
          <div>
            <p className="eyebrow">{gallery.eyebrow}</p>
            <h2>{gallery.title}</h2>
          </div>
          <a href="/gallery" className="btn btn-dark">View gallery <Arrow /></a>
        </div>
        <div className="reveal">
          <GalleryFolders heading="h3" />
        </div>
      </div>
    </section>
  );
}
