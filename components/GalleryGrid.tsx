"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Arrow, ArrowLeft } from "./Icons";

// The first photos can be on screen straight away, so they load without waiting for a scroll.
const EAGER = 6;

type GalleryPhoto = { src: string; width: number; height: number; alt: string };

// Photo grid; clicking a photo opens it full screen (arrow keys move, Esc closes).
export default function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  const move = (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`View photo: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} loading={i < EAGER ? "eager" : "lazy"} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 400px" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {current && <Image key={current.src} src={current.src} alt={current.alt} width={current.width} height={current.height} loading="eager" sizes="100vw" />}
        <button type="button" className="lb-close" onClick={() => dialog.current?.close()} aria-label="Close">×</button>
        <button type="button" className="lb-prev" onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft /></button>
        <button type="button" className="lb-next" onClick={() => move(1)} aria-label="Next photo"><Arrow /></button>
      </dialog>
    </>
  );
}
