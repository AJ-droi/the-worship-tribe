import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => gallery.folders.map((f) => ({ slug: f.slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return gallery.folders.find((f) => f.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const folder = await find(params);
  return { title: folder ? `${folder.title} photos` : "Photo Gallery" };
}

export default async function FolderPage({ params }: Props) {
  const folder = await find(params);
  if (!folder) notFound();
  return (
    <>
      <Nav solid />
      <main id="main" className="section legal">
        <div className="container">
          <p className="eyebrow"><a href="/gallery">← All folders</a></p>
          <h1>{folder.title}</h1>
          <p>{folder.photos.length} photos</p>
          <GalleryGrid photos={folder.photos} />
          <div className="btn-row">
            <a href="/gallery" className="btn btn-dark">Back to gallery</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
