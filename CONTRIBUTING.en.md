# Contributor Guide (Local Development Setup)

中文版：[CONTRIBUTING.md](./CONTRIBUTING.md)

> "捏捏的取景框" (Nie Nie's Viewfinder) — an unofficial fan site for Nie YuJing (Nie Nie, BEJ48 TEAM B). A pure front-end static site.
> Live: https://nyjfans.top 　Repo: https://github.com/kazei508/nie-viewfinder

This guide covers everything a new contributor needs to go from cloning the code to submitting a change. Deployment settings are documented in [`DEPLOY.en.md`](./DEPLOY.en.md).

---

## 1. Access & Permissions

- The repository is **Public**: anyone can browse, clone, and fork it, but **no one has push access by default**.
- To push branches and open Pull Requests directly, the repo owner must invite you as a **collaborator** under **Settings → Collaborators** (by GitHub username or email). Accept the invitation on GitHub to get write access.
- If you are not invited, you can still work via Fork: fork the repo to your own account, make changes there, and open a Pull Request back to the original repo for review.

## 2. Prerequisites

Install these tools once:

| Tool | Version | Notes |
| --- | --- | --- |
| Git | any recent version | Version control |
| Node.js | **20 or 22** | Runs the dev server and build |
| npm | bundled with Node | Package manager |
| Git Bash | recommended on Windows | To run the `.sh` scripts in this repo |

Verify in your terminal:

```bash
node -v
npm -v
git --version
```

> Network note: if cloning from GitHub times out on a direct connection, configure a local proxy for Git (e.g. `git config --global http.proxy http://127.0.0.1:<port>`). Skip this if you can connect directly; use the port from your own proxy tool.

## 3. Clone & Install Dependencies

If you have been invited as a collaborator (write access):

```bash
git clone https://github.com/kazei508/nie-viewfinder.git
cd nie-viewfinder
npm ci
```

Via Fork: click **Fork** on GitHub first, then clone your own fork:

```bash
git clone https://github.com/<your-username>/nie-viewfinder.git
cd nie-viewfinder
npm ci
# Add the upstream repo to stay in sync
git remote add upstream https://github.com/kazei508/nie-viewfinder.git
```

`npm ci` installs all dependencies from `package-lock.json` (including devDependencies; do not use `--production`).

## 4. Local Development

Start the dev server (Vite, default port **8001**):

```bash
npm run dev
```

Open http://localhost:8001 in your browser; changes hot-reload.

> On Windows, if `npm run dev` fails to start, run directly: `npx vite --port 8001 --host`.

Before committing, run the checks to make sure there are no type or lint errors:

```bash
npm run typecheck   # TypeScript type check
npm run lint        # Type check + ESLint
```

## 5. Local Build Check

Before submitting, run the same static build used in production to confirm everything compiles:

```bash
bash tools/build-static.sh
```

Output goes to `dist/` (git-ignored; do not commit it). A clean, error-free build is good to go.

> Use `bash tools/build-static.sh` to verify the production output; `npm run build` is not the production build command. See `DEPLOY.md` for details.

## 6. Branch & Commit Conventions (Important)

**`main` is the production line**: pushing to main triggers an automatic Cloudflare Pages build and updates https://nyjfans.top immediately. Follow these rules:

1. Do not edit code directly on `main`. Start a branch from the latest main each time:

   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/xxx        # or fix/xxx, chore/xxx
   ```

2. Develop and commit on your own branch. Use Chinese or English messages with a conventional prefix:
   - `feat:` new feature / new content
   - `fix:` bug fix
   - `refactor:` refactor (no behavior change)
   - `chore:` misc, copy, config tweaks

   Example: `feat: add two new quotes to the quotes section`

3. Push your branch and open a **Pull Request** to `main` on GitHub, describing the changes. The maintainer reviews and merges; delete the branch afterward.
4. Sync your branch with the upstream latest:

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

## 7. Staged Releases & Changelog

The site is **not updated on a fixed schedule**. Changes batch up and ship together: day-to-day work accumulates on feature branches, and only at a release point are they merged into `main`, deployed, and logged.

### 7.1 Accumulating changes

- Commit all work on feature branches; do not merge directly into `main`. Parallel changes stay isolated.
- Feature branches can be pushed to the remote; Cloudflare generates preview deployments for non-`main` branches so you can review before merging.

### 7.2 Release flow

1. The maintainer decides a batch (a related set of content / features) is ready to ship.
2. Pull the latest `main`, then run `npm run typecheck`, `npm run lint`, and `bash tools/build-static.sh` locally to confirm there are no errors.
3. Update the in-site changelog (see 7.4).
4. Open PRs for the feature branches; after review, merge them into `main`. Cloudflare deploys automatically.
5. Tag and push the release version (see 7.3).

### 7.3 Version numbers (semantic versioning)

- Format: `vMAJOR.MINOR.PATCH`, e.g. `v1.0.0`.
  - `MAJOR`: a major overhaul or a breaking structural change;
  - `MINOR`: a new feature / content section;
  - `PATCH`: a small fix, copy or style tweak.
- Tag the commit that was merged into `main` for the release:

  ```bash
  git tag v1.0.0
  git push origin v1.0.0
  ```

### 7.4 Changelog entries

- The in-site log lives in the `CHANGELOG` array at the top of `src/pages/HomePage/sections/AuthorSection.tsx`; **the newest entry goes first**.
- Each entry records the date and this batch of changes, grouped as Added / Changed / Fixed, and credits contributors when applicable. Example:

  ```ts
  { date: '2026.12.15', text: 'Added: two new quotes; Changed: performance card layout. Thanks to @xxx.' },
  ```

### 7.5 Pre-release checklist

- [ ] `npm run typecheck`, `npm run lint`, and `bash tools/build-static.sh` all pass
- [ ] The in-site CHANGELOG has a new entry for this batch
- [ ] No leftover debug code, no secrets / tokens committed
- [ ] Placeholder content (e.g. quotes still to be filled) is not shipped live
- [ ] A version tag is created and pushed after merging to `main`

## 8. Project Layout

```
nie-viewfinder/
├── public/                 # Static assets, copied as-is into dist/
│   ├── audio/             # Easter-egg BGM and other audio
│   ├── fonts/             # Self-hosted fonts (do not edit manually)
│   └── images/            # Promotional photos and other images
├── src/
│   ├── components/        # Base components, layout, shadcn/ui
│   ├── data/              # Site content (TypeScript; edit here first)
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities and style constants
│   └── pages/
│       └── HomePage/
│           └── sections/  # Home page section components
├── scripts/               # dev / build scripts (usually untouched)
├── tools/                 # Static build and font processing scripts
├── DEPLOY.md              # Cloudflare Pages deployment reference
└── CONTRIBUTING.md        # Chinese version of this guide
```

### Section → Data File → Component

| Section | Data file | Section component |
| --- | --- | --- |
| Profile | `src/data/profile.ts` | `ProfileSection.tsx` |
| Social links | `src/data/socials.ts` | `SocialSection.tsx` |
| Anniversaries | `src/data/anniversaries.ts` | `AnniversarySection.tsx` |
| Timeline | `src/data/timeline.ts` | `TimelineSection.tsx` |
| Quotes | `src/data/quotes.ts` | `QuotesSection.tsx` |
| Performances | `src/data/performances.ts` | `PerformancesSection.tsx` |
| Navigation | `src/data/nav.ts` | `Header.tsx` |
| Site name / slogan | `src/data/config.ts` | referenced in several places |

All section components live in `src/pages/HomePage/sections/`. To add a new home-page section, follow the existing section pattern and import it in the home page entry.

## 9. Notes

- **Never commit secrets, tokens, or passwords.** Cloudflare and GitHub authorization live in the platform dashboard and local Git config, not in the repo. `node_modules/`, `dist/`, and `logs/` are ignored — do not force them in.
- **Copyright**: this is an unofficial fan site. Names, photos, footage, and text belong to their original owners and Beijing STAR48 Media; added content is for non-commercial display only and does not represent the official group.
- **Fonts**: after adding a large amount of new Chinese copy, rerun the font subsetting script per section 4 of `DEPLOY.en.md`; otherwise new characters fall back to system fonts. Ordinary copy tweaks usually do not require this.
- Do not modify `src/components/ui/*` (locked shadcn/ui components) or the build entry/config. Ask the maintainer first if unsure.
- **Visual style**: the whole site follows a cold-silver viewfinder language — square or near-square corners, 1px thin lines, generous whitespace, low-saturation cool silver. Avoid pink-purple gradients, hearts, rounded large cards, or any cutesy look. Placeholder ("to be filled") fields use a dashed border with muted text; do not hard-code placeholder copy into the page.
- Keep the fixed facts in the site (name, nickname, birthday, representative color, fan club name, etc.) consistent with the current `src/data/`; verify before editing rather than relying on memory.
