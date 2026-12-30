# Guide for working on sahanpramuditha.com

A 3D city on an island. Visitors see it from above, click a building to fly to it, and go in.
Astro, TypeScript and Three.js, with a Cloudflare Worker for the parts that need a server.

## Run it

Needs Node 22.23.4 or newer. Run everything in the `source` folder.

| Command | What it does |
| --- | --- |
| `npm install` | Once, before anything else |
| `npm run dev` | Runs the pages at http://localhost:4321 and reloads as you edit. The Worker is not included, so `/daily` and everything under `/api/` give a 404 |
| `npm run build`, then `npx wrangler@4 dev` | Runs the whole site with the Worker at http://localhost:8787. Build again after each change to the pages |
| `npm run check` | Checks the code for mistakes. It should say 0 errors |
| `npm run release` | Builds, and puts the result where Cloudflare picks it up |
| `npm run models` | Shrinks Blender models from `models-src/` into `public/models/` |

## Where things are

| Path | What it is |
| --- | --- |
| `src/content/places/*.md` | One file per place: name, position, words |
| `src/lib.ts` | `OPEN` lists the places visitors can enter. The others are white models, "Under construction" |
| `src/city/main.ts` | Starts the city and handles clicks, pages and moving between places |
| `src/city/city.ts` | The 3D scene: camera, light, clicks |
| `src/city/land.ts` | Coast, roads, railway and hills, as lists of points |
| `src/city/buildings.ts` | Which code builds which building |
| `src/city/<place>` | The code of each place, such as `home.ts`, `lab.ts`, `cafe/`, `museum/` |
| `src/city/sound.ts` | The city's sounds, made in code |
| `src/components/`, `src/pages/` | The words and controls over the city, and the ordinary pages |
| `src/light/` | The light front page for phones and computers without a graphics card |
| `src/styles/corner.css` | The words and buttons at the bottom left of every place |
| `src/projects.ts`, `src/work.ts`, `src/services.ts` | Projects and services |
| `worker/` | Letterbox, newspaper, coffee shop notes, live visitors, films |
| `wrangler.jsonc` | Settings of the Worker |

## Rules to keep

1. In visitor-facing words and pictures, never name a city or show the owner's real location. Say "Sri Lanka". Time zone names in the code are fine.
2. Every place has one job, and nothing repeats across places. For example, all projects are in the Lab only.
3. One gold button per place (`.button--gold`). Other actions are quiet links. Short text.
4. No side panels or drawers.
5. The first click on a building only zooms to it. The second goes inside.
6. Use only photos already in the site. Ask the owner before adding any photo of a person or private details.
7. It must work on phones and with reduced motion.
8. Build one place at a time, and let the owner see it before it goes live. Going live needs the owner's yes each time.
9. Keep the credits, such as the Moon map (Solar System Scope, CC BY 4.0) and the star data (licence in `src/city/telescope/`).

Colours that match the city: walls #f1f4f6, stone #eee3cc, trim #f8f1e2, concrete #b9bab4, brick #8a4336, tile #b5532f,
oak #c39461, teak #6e4527, black #171b20, graphite #2a3139, steel #3b4147, gold #d2a84a, brass #b48a48, green #17423a,
teal #276a68, paving #d6ccb8, plants #4f7a45, glass #59646c, night glow #ffc56b. Matt surfaces and small bevels.
New 3D parts: no image files, no real lights of their own, few meshes, front towards +z, ground at y = 0.

## How this repository works

| Folder | What it is |
| --- | --- |
| `source/` | The code. Edit only here |
| `site/`, `worker/`, `wrangler.jsonc` at the top | The finished copy that Cloudflare publishes. Made by `npm run release`, never edited by hand |

The repository is public. Never commit keys, private photos or personal details.

## Put it live

Cloudflare publishes whatever reaches `main` at sahanpramuditha.com. Another branch gets a test link instead, so use one first.
Changing `source/` alone does not change the live site.

1. `git pull`, then `git switch -c my-change`.
2. Edit in `source/`. In that folder, run `npm run check`.
3. In `source/`, run `npm run release`. It builds, then updates `site/`, `worker/` and `wrangler.jsonc`.
4. `git add -A`, `git commit -m "What changed"`, `git push -u origin my-change`. Look at the test link.
5. After the owner's yes: `git switch main`, `git merge my-change`, `git push`.

- Do not run `wrangler deploy` from here. It would publish at once, past the repository.
- Always keep the `durable_objects` and `migrations` lines in `wrangler.jsonc`. They hold the newspaper's articles and the coffee shop notes.
- To go back, restore an older `site/` but keep `worker/` and `wrangler.jsonc`.
- One file can be at most 25 MB on Cloudflare.
- Do not change `build.mjs` or `package.json` at the top of the repository.

## Not in this repository

These secrets live only in Cloudflare (Worker `under-consruction`, Settings, Variables and Secrets). The site runs without
them, but the part in question stays off or shows less. For local tests, put your own in `.dev.vars`, which git ignores.

| Secret | For |
| --- | --- |
| `RESEND_API_KEY` | Emails from the letterbox, newspaper and coffee shop |
| `TMDB_TOKEN` | Real film listings in the Cinema |
| `GEMINI_API_KEY` | Automatic drafts for the newspaper |
| `YOUTUBE_KEY` | Song search on the coffee shop TV |
| `PRESS_KEY` | Bringing a drafted newspaper issue in from outside |

The articles, notes and other data visitors made are in Cloudflare's database, not here. A local run starts empty.
