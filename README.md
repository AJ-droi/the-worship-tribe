# The Worship Tribe — website

One-page Next.js site for The Worship Tribe (Derby), built on the layout of the
"Christian X" Webflow church template, with the ministry's own copy and photos.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
| --- | --- |
| All text (edit here) | `content/site.ts` |
| Photos + alt text | `public/images/`, `lib/images.ts` |
| Photo Gallery folders | `app/gallery/`; photos in `public/images/gallery/`, folders listed in `content/site.ts` (`gallery.folders`) |
| Logo | `public/logo-mark.png`, `public/logo-full.png` (cut from the Sunday flyer) |
| Colours & styling | `app/globals.css` (`:root` variables) |
| Prayer request form | `components/PrayerForm.tsx` → `app/api/prayer/route.ts` |
| Privacy page | `app/privacy/page.tsx` (draft — client to review) |
| Original copy | `copy.md` |

Page order: Hero → 2027 Theme → Welcome → Who We Are / Vision / Mission → Core Values →
What We Do (ministry slider) → Multicultural Family → Services & Gatherings → Photo Gallery → Leadership → About Rev. Seyi Israel → Get Involved →
Media & Resources → Prayer Requests → Contact (map) → closing call to action → Footer.

## Prayer request emails

The form emails each request to the prayer team with [Resend](https://resend.com); nothing is
stored on the site. Copy `.env.example` to `.env.local` (and set the same on Vercel):

- `RESEND_API_KEY` — from Resend
- `PRAYER_FROM` — sender on a verified domain, e.g. `The Worship Tribe <prayer@yourdomain>`
- `PRAYER_TO` — prayer team inbox(es), comma-separated

Until these are set the form shows a friendly "couldn't send" message.

## Still needed from the client (marked TODO in `content/site.ts`)

- Social links (Instagram, Facebook, YouTube…) — hidden until added
- Dates for 1st Friday Prayer and Worship
- Link for Messages and Teachings (card says "Coming soon")
- The real domain (`site.url`, used for social previews)
- Sign-off on the prayer privacy wording and Privacy Policy
