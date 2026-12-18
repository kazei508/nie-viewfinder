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

## 7. Review, Merging & Changelog

This site **no longer batches releases**: as soon as a PR is merged into `main`, it is built and shipped. Merging therefore depends on when the maintainer has time, not on waiting for a "release day".

### 7.1 What happens after you open a PR

1. **Automated checks**: GitHub Actions runs type checking, ESLint, and the static build (the Verify workflow).
2. **Automatic preview**: Cloudflare creates an isolated preview URL for your branch (like `https://<branch-name>.nyjfans.pages.dev`). Open it from the Cloudflare comment on the PR to see the real result; the live site is untouched.
3. **Maintainer review**: the changes and the preview are reviewed; when there is time, it is merged directly.
4. **Merge means ship**: after merging into `main`, Cloudflare deploys to https://nyjfans.top, usually live within 1–2 minutes.

### 7.2 How long does it take, and how to follow up

- There is no fixed turnaround. The maintainer **merges whenever there is time**; a pending PR does not affect the live site, so waiting is fine.
- **If a PR sits for a long time with no merge and no rejection comment, just ping the maintainer in the group chat** and share the PR link.
- Do not send only "are you there?" — send the **PR link plus one sentence** (what changed, when you hope it goes live). That is the fastest.
- If changes are requested: keep committing to the **same branch** and push again; the PR updates automatically. No need to open a new one.

### 7.3 The maintainer writes the changelog

- The in-site changelog lives in the `CHANGELOG` array at the top of `src/pages/HomePage/sections/AuthorSection.tsx`; **the newest entry goes first**.
- **The maintainer writes it at merge time; contributors do not need to touch this file** (several PRs editing the same spot causes conflicts, and one owner is simpler).
- Entries are grouped as Added / Changed / Fixed, and contributors may be credited:

  ```ts
  { date: '2026.12.20', text: 'Added: 50-show milestone row in the performance stats card; Fixed: yearly count rules. Thanks to @xxx.' },
  ```

### 7.4 Version numbers (decided case by case, not on a fixed cadence)

- Releases are no longer cut "every so often". When writing the changelog, the maintainer decides whether this change deserves its own version: **worth it — add a version number; a few small fixes — skip it**.
- When a version is used, it still follows semantic versioning `vMAJOR.MINOR.PATCH`:
  - `MAJOR`: major overhaul or a breaking structural change;
  - `MINOR`: a new feature / content section;
  - `PATCH`: a small fix, copy or style tweak.
- The tag goes on the merged `main` commit:

  ```bash
  git tag v1.1.0
  git push origin v1.1.0
  ```

- Version numbers are maintained by the maintainer only; contributors do not need to handle them.

### 7.5 After merging

- Once merged, the branch can be deleted: GitHub shows a **Delete branch** button after merging; clean up the local one with `git branch -d <branch>`.
- Sync your local copy:

  ```bash
  git checkout main
  git pull origin main
  ```

### 7.6 Self-check before opening a PR (contributors)

- [ ] `npm run typecheck`, `npm run lint`, and `bash tools/build-static.sh` all pass
- [ ] No leftover debug code, no secrets / tokens committed
- [ ] Placeholder content ("to be filled" fields) is neither deleted nor hard-coded
- [ ] The PR description states what changed, why, and which section you checked

> The changelog and version tags are the maintainer's job — **you do not need to edit `CHANGELOG` in `AuthorSection.tsx`**.

## 8. Where the Data for Each Section Lives (no coding required)

This section is for people who **only add content and do not write logic**: all site text and data live in a few `.ts` files under `src/data/`. You only need to **copy an existing entry, keep the same shape, and replace the text inside the quotes** — no TypeScript knowledge needed.

### 8.1 Three rules before you start

1. **Only change the text inside quotes**; do not touch the structure: `{ }`, `[ ]`, `,`, `:`.
2. **Entries must be separated by commas** (English commas). A trailing comma after the last entry is optional, but none in between may be missing.
3. **Never put a straight ASCII apostrophe `'` inside the text** (it terminates the string). Use typographic quotes " " or 《》 instead.

Two more: save the file as **UTF-8**; if unsure after editing, run `npm run dev` locally to check, or just open a PR and look at the Cloudflare preview.

### 8.2 Overview: which file to edit for which section

| Section | Data file | What you add | Component change needed |
| --- | --- | --- | --- |
| Profile | `src/data/profile.ts` | Height, fan name, skills, hobbies, photo path | No |
| Social links | `src/data/socials.ts` | Add/remove platform cards, account URLs | No |
| Anniversaries | `src/data/anniversaries.ts` | Debut / team-join dates and copy | No |
| Timeline | `src/data/timeline.ts` | New timeline nodes | No |
| Quotes | `src/data/quotes.ts` | Quote text and source | No |
| Performances | `src/data/performances.ts` | Date and title of each show | No |
| Site name / slogan | `src/data/config.ts` | Site name, English name, slogans | No |
| Navigation | `src/data/nav.ts` | Header menu items | Usually no (only when adding/removing sections) |

### 8.3 How to edit each section

#### 8.3.1 Profile — `src/data/profile.ts`

The whole file is a **single object** (`export const PROFILE = { ... }`). Change values; do not add or remove keys.

```ts
nicknames: ['捏捏', '麻薯', '小聂'],        // array: separate items with English commas, each in single quotes
height: '166cm',
supportColor: '银白色',
supportColorHex: '#E8ECEF',
fanName: '肉肉',
catchPhrase: '待补充',                     // replace this text with the real catch phrase
skills: ['干饭', '跳舞', '钢琴'],           // array: keep quotes and commas when adding/removing
hobbies: ['花钱', '开车', '看吃播'],
```

- Fields that are not public yet stay as `'待补充'`; the UI renders them in a muted placeholder style. **Do not delete the field.**
- `photoUrl` points to an image in `public/images/`. To swap the photo, put the file there first, then update the path (e.g. `'/images/formula.jpg'`).

#### 8.3.2 Social links — `src/data/socials.ts`

An array; one card per platform. **To add one, copy a whole `{ ... }` block** and edit the fields:

```ts
{
  key: 'weibo-3',                 // unique id, must not duplicate another entry
  platform: '微博',
  initial: 'WB',                  // Latin monogram shown on the card
  accountName: '账号名称',
  description: '一句话说明这个账号是做什么的。',
  url: 'https://weibo.com/u/xxxxxxxxxx',
  status: 'active',               // active = live; pending = to be filled
  tag: '官方',                    // optional label; omit it and no tag is shown
},
```

- `key` must be unique; without `url` the card cannot be clicked through.

#### 8.3.3 Anniversaries — `src/data/anniversaries.ts`

Only two cards (debut / team join). Edit dates and copy:

```ts
{
  id: 'debut',                    // 'debut' or 'team' — do not change
  label: 'DEBUT',
  title: '出道 / 入团日',
  date: '2023-03-11',             // hyphen format, used for counting days
  dateLabel: '2023.03.11',        // dotted format, used for display
  cornerLabel: '出道',
  footerText: '2023.03.11 以BEJ48十二期生身份出道',
  verb: '已陪伴',
},
```

- **`date` uses hyphens `YYYY-MM-DD`; `dateLabel` uses dots `YYYY.MM.DD`.** Do not mix them.
- The birthday constants at the end (`BIRTH_YEAR` / `BIRTH_MONTH` / `BIRTH_DAY`) drive the birthday countdown — confirm with the maintainer before changing.

#### 8.3.4 Timeline — `src/data/timeline.ts`

An array sorted by time. To add a node, copy a block, edit it, and **insert it in the right chronological position**:

```ts
{
  id: 't20270101',                // recommended: t + date, to keep ids unique
  date: '2027-01-01',             // hyphen format; use '' when the date is unknown
  dateLabel: '2027.01.01',        // dotted format, shown on the page
  title: '节点标题',
  desc: '',                       // description, may be empty
  badge: '新公演首演',             // optional badge
},
```

- Placeholder nodes (`pending: true`) stay at the end of the array; do not insert anything after them in the middle.
- An empty `date` renders as the muted placeholder style.

#### 8.3.5 Quotes — `src/data/quotes.ts`

An array. When you add a real quote, **delete the whole `pending: true` line**, otherwise it keeps the muted "to be filled" look:

```ts
{
  id: '4',                                  // incrementing and unique
  content: '语录正文，原话照录，不要自行改写。',
  source: '2026.06.19 《明天也是不会改变的一天》生日公演',
},
```

- Write the source as fully as possible (date + show / occasion) so it can be verified later.

#### 8.3.6 Performances — `src/data/performances.ts` (edited most often)

The structure is **grouped by year**, one `items` array per year, one line per show:

```ts
{
  year: '2026',
  items: [
    { no: 179, date: '2026.01.02', show: 'TEAM B《B·RISE梦之门》剧场公演' },
    { no: 180, date: '2026.01.11', show: 'TEAM B《B·RISE梦之门》剧场公演' },
  ],
},
```

**Follow these rules and you will rarely go wrong:**

1. `date` uses dots `YYYY.MM.DD`; `no` is a global running number — **continue after the previous show**.
2. **Insert in date order.** Do not just append at the end of the array: the site's stats and milestones accumulate in array order, so out-of-order entries break the numbers.
3. When a new year starts, **open a new year block**: `{ year: '2027', items: [ ... ] }`, continuing the `no` sequence.
4. How `show` is written decides which category it lands in:
   - Guest (助演) shows: start with **`【助演】`**, e.g. `【助演】TEAM E《遗忘的国度》剧场公演`;
   - Substitute (代役) shows: start with **`【代役】`**;
   - Main series are matched by book-title marks: `《我的舞台》`, `《B A FIGHTER》`, `《B A FIGHTER》2.0`, `《B·RISE梦之门》`, `《不眠之夜》`;
   - Anything else falls into "other special shows".
5. Copy the official title as-is; do not append notes like "第X场" or "合集", which can break the classification.

**All of the following are computed automatically — never edit these numbers by hand**: total show count, per-year counts, per-category stats (with date ranges), and the every-50-shows milestone row. Guest shows never count toward the total (already excluded in code).

#### 8.3.7 Site name and slogans — `src/data/config.ts`

```ts
export const SITE_NAME = '捏捏的取景框';
export const SITE_TAGLINE = 'BEJ48 TEAM B · 聂渝景 非官方粉丝应援站';
export const SLOGAN_MAIN = '爱的本质是「被看见」，愿你能被更多人看见';
```

Edit the text inside the quotes only. Do not rename the variables (`SITE_NAME` etc.) or the page will not find the value.

#### 8.3.8 Navigation — `src/data/nav.ts`

```ts
{ label: '公演场次记录', hash: '#performances', icon: 'stage' },
```

- `hash` must match the section's `id`;
- `icon` must be one of the names declared in `NavIconKey` at the top of the file (e.g. `stage`, `quote`);
- **Adding or removing a section is a structural change** that also touches components — check with the maintainer first.

### 8.4 Self-check after editing

| Symptom | Most likely cause |
| --- | --- |
| Blank page / build fails with `Unexpected token` | A missing or extra comma between entries |
| A large block turns red and everything after it breaks | A straight apostrophe `'` inside the Chinese text terminated the string |
| typecheck reports a missing property | A field name is misspelled (e.g. `dateLable`) or a required field was deleted |
| Performance numbers do not add up | New shows were not inserted in date order, or the `show` prefix / book-title marks are wrong |
| Newly added Chinese characters fall back to a system font | Many new characters require rerunning the font subsetting script (DEPLOY section 4) — ask the maintainer |

Check order: `npm run typecheck` → `npm run lint` → `bash tools/build-static.sh`. All three clean, then open the PR.

## 9. Project Layout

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

All section components live in `src/pages/HomePage/sections/`. To add a new home-page section, follow the existing pattern and import it in the home page entry. For which data file belongs to which section, see the **overview in 8.2**.

## 10. Notes

- **Never commit secrets, tokens, or passwords.** Cloudflare and GitHub authorization live in the platform dashboard and local Git config, not in the repo. `node_modules/`, `dist/`, and `logs/` are ignored — do not force them in.
- **Copyright**: this is an unofficial fan site. Names, photos, footage, and text belong to their original owners and Beijing STAR48 Media; added content is for non-commercial display only and does not represent the official group.
- **Fonts**: after adding a large amount of new Chinese copy, rerun the font subsetting script per section 4 of `DEPLOY.en.md`; otherwise new characters fall back to system fonts. Ordinary copy tweaks usually do not require this.
- Do not modify `src/components/ui/*` (locked shadcn/ui components) or the build entry/config. Ask the maintainer first if unsure.
- **Visual style**: the whole site follows a cold-silver viewfinder language — square or near-square corners, 1px thin lines, generous whitespace, low-saturation cool silver. Avoid pink-purple gradients, hearts, rounded large cards, or any cutesy look. Placeholder ("to be filled") fields use a dashed border with muted text; do not hard-code placeholder copy into the page.
- Keep the fixed facts in the site (name, nickname, birthday, representative color, fan club name, etc.) consistent with the current `src/data/`; verify before editing rather than relying on memory.
- **The changelog and version numbers are maintained by the maintainer at merge time** — contributors do not edit `CHANGELOG` or create tags.
