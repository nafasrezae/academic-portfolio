# Academic Portfolio
A responsive, English-language academic portfolio for a Computer Engineering student pursuing Data Science. Built with React 19, Vite, Tailwind CSS 4 and Google Material Web (Material Design 3).

## Start
```bash
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Production
```bash
npm run build
npm run preview
```

## Edit content
- `src/profile.js`: Name, university, email, academic interests, sample projects, blog posts, skills, and links. Before publishing, replace sample content and set `emailIsPlaceholder: false` once an actual email is supplied.
- `public/img.webp`: The supplied original artwork. Replace with an image using the same filename or change `profile.artwork`. It is artwork, not a profile portrait.
- `src/pages/`: Individual pages (Home, CV, Research, Projects, Blog, Contact), including project and blog detail pages.
- `src/components/`: Reusable navigation, footer, controls, and project cards.
- `src/style.css`: Global styling and responsive layout; theme colors are CSS variables.
- `src/router.js`: Hash-based navigation, including direct routes, so static hosting does not require rewrite rules.

Mock projects, notes, education, and skills are intentionally illustrative and not claims of actual achievements. The supplied artwork is included unchanged. Verify permission and attribution for public use if the artwork is not yours.

## Layered hero artwork (V3)
The home page returns to the warm cream and navy palette of version 1. The original artwork remains unchanged in public/img.webp. In src/components/LayeredArtwork.jsx the image is rendered twice: once behind the text and once as an accessible-hidden, masked foreground cutout. The CSS selectors .hero-art-back and .hero-art-front produce the rightward fade and depth effect, while --art-width and --headline-overlap control composition. The polygon is specific to the supplied picture; replacing the artwork requires updating the polygon. On small screens the foreground layer is disabled to keep the heading fully readable. This is a static CSS depth illusion, not an actual 3D model.

## V4: full-bleed left artwork
The visual update is in CSS only; the artwork alt text is also clarified. The original cobalt (#1d2bd6, sampled from the artwork) now extends to the viewport's left edge. The artwork uses its natural 2:3 aspect ratio at full height, so the octopus tentacle is visible below the original fold. Rightward fade and the overlapping head layer remain in place. The header and other pages keep the cream background. The fade at the bottom is limited to the last 4%.
