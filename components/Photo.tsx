import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

type Props = { name: ImageKey; className?: string; sizes?: string; priority?: boolean; position?: string };

// Fills its (relatively positioned) parent.
export default function Photo({ name, className, sizes = "(max-width: 768px) 100vw, 50vw", priority, position }: Props) {
  const img = images[name];
  return (
    <div className={`photo ${className ?? ""}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} style={{ objectPosition: position ?? img.position ?? "center" }} />
    </div>
  );
}
