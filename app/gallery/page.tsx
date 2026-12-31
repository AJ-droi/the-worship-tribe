import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GalleryFolders from "@/components/GalleryFolders";
import { gallery } from "@/content/site";

export const metadata: Metadata = { title: "Photo Gallery", description: gallery.title };

export default function GalleryPage() {
  return (
    <>
      <Nav solid />
      <main id="main" className="section legal">
        <div className="container">
          <p className="eyebrow">{gallery.eyebrow}</p>
          <h1>{gallery.title}</h1>
          <p>{gallery.intro}</p>
          <GalleryFolders eager />
        </div>
      </main>
      <Footer />
    </>
  );
}
