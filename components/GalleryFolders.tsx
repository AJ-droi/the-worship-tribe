import Image from "next/image";
import { gallery } from "@/content/site";

// Folder cards, used on the home page and on /gallery. Set `eager` where they show without scrolling.
export default function GalleryFolders({ heading: Heading = "h2", eager = false }: { heading?: "h2" | "h3"; eager?: boolean }) {
  return (
    <ul className="folders">
      {gallery.folders.map((f) => (
        <li key={f.slug}>
          <a href={`/gallery/${f.slug}`} className="folder">
            <div className="photo ratio-4x3">
              <Image src={f.photos[f.cover].src} alt="" fill loading={eager ? "eager" : "lazy"} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 400px" />
            </div>
            <Heading className="folder-title">{f.title}</Heading>
            <p>{f.photos.length} photos</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
