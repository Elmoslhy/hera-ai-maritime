<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Careers introduction media and copy in src/content/careers.ts and serve its ocean image from public/media, so all localized Careers pages share the same calm visual without relying on the external asset gateway.
- Keep the homepage pointer trail in a presentation-only canvas keyed to the descent section's scroll progress; keep the native cursor over controls (the CraftCursor component replaces it elsewhere on the homepage), skip controls and touch input, respect reduced motion, and stop drawing once traces fade to keep navigation accessible and idle rendering inexpensive.
- /deck is a hidden, noindex presentation route composed from exported seker components and content files; never link it from Nav or Footer, so it stays private.
- Share walkthrough film presentation and view selection across site walkthroughs and deck scenarios, with media pointers and extracted posters, to keep playback, accessibility and printed evidence consistent without changing scenario logic.
- Serve walkthrough films and posters as plain files in public/walkthroughs, because the externally hosted site does not provide the Lovable asset gateway.
- The /intelligence tasking screen (TaskingMap.tsx) lazy-loads MapLibre on scroll with EOX Sentinel-2 cloudless 2016 tiles only (later years are non-commercial), and falls back to public/tasking-final.jpg without WebGL.
- Keep supplied HERA AI image pointers and industry-to-image mapping in src/content/hera-images.ts so placements share the original full-resolution media and descriptive alt text.
- Serve HERA AI and company images as plain files in public/media, because the externally hosted site does not provide the Lovable asset gateway.
- Serve the homepage name-introduction falcon portrait from public/media alongside its shared translated section, so all languages and the external host display the same image.
- Serve the company film as a plain file in public/film and keep it under the repository's 10 MB per-file limit, with playback started only on request, so the externally hosted site can deliver it and the page stays light for visitors who skip it.
- Select company film and matching poster by locale through src/content/brand-film.ts, so Arabic can use its supplied film without replacing other languages' media.
- Languages: English has no prefix and French, German, Luxembourgish and Arabic live under /fr, /de, /lb and /ar through router rewrites (src/i18n/config.ts), so route files stay single; /deck and static files are never prefixed.
- Write page copy in English in the components and content files; the project JSX runtime (jsxImportSource @/i18n in tsconfig) translates text, alt and aria labels and in-app anchors from src/i18n/locales/{fr,de,lb,ar}.ts keyed by the English string, so every new or changed English string needs an entry in every locale file or it shows in English. Strings built by concatenation are not translated: use whole sentences or useT().
- Wrap each route's head() in localizeHead (src/i18n/head.ts) so titles, canonical and hreflang follow the language.
- Use logical Tailwind classes (ps/pe/ms/me/start/end/text-start) for layout that should mirror in Arabic, and dir="ltr" on product mock-ups, maps and coordinate-drawn diagrams that must not mirror.
- Keep the vision, mission, Seker Tenets and core values in src/content/tenets.ts and render them through the shared Tenets components, so the Company, Careers and Our Principles pages never drift apart; the one-line values worded for /principles live there too as principlesValues.
- Define Careers groups and their card order in jobGroups (src/content/careers.ts) by job ID, and derive the role page group label, image and JobPosting employment type and location from the job record, so the listing, role pages and job-search data never drift apart.
- Keep glossary terms in src/content/glossary.ts with anchor ids derived from the English term, and read the page, its search and its DefinedTermSet data from there, so direct links stay the same in every language.
- Newsroom posts live in src/content/newsroom.ts, newest first; serve their card images from public/media and give a post a plain heroImage when its card image carries wording, so the article header stays readable on the external host.
- The homepage hero lens (src/components/SekerSatelliteLens.tsx) is supplied code kept verbatim; it reads the globe's spin from the element labelled "Earth rotating, seen from orbit" and must share its texture (src/assets/earth-hires.jpg) with HeroScene, and CraftCursor and PointerTrail stand down while it sets cursor none on its section, so the zoomed view lines up and only one pointer shows.
- HERA Market Watch editions live only in src/data/market-watch.json (currentEdition, pastEditions, and translations for edition text not in the locale files); src/data/marketWatch.ts re-exports it, types and helpers stay in src/lib/market-watch.ts and the page in src/routes/market-watch.tsx. The /market-watch and home route loaders read the newest copy of that JSON from raw.githubusercontent.com on main and fall back to the bundled copy, so a weekday edition goes live by committing that one file, with no site republish and no layout change.
