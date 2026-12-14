import { Facebook, Instagram, Tiktok, Youtube } from "./Icons";
import { site } from "@/content/site";

const icons = { instagram: Instagram, facebook: Facebook, youtube: Youtube, tiktok: Tiktok };
const labels = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", tiktok: "TikTok" };

// Shows only the networks with a link set in content/site.ts.
export default function Socials({ className = "socials" }: { className?: string }) {
  const links = (Object.keys(icons) as (keyof typeof icons)[]).filter((k) => site.socials[k]);
  if (!links.length) return null;
  return (
    <ul className={className}>
      {links.map((k) => {
        const Icon = icons[k];
        return (
          <li key={k}>
            <a href={site.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${labels[k]}`}><Icon /></a>
          </li>
        );
      })}
    </ul>
  );
}
