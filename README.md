<h1 align="center">
  <img src="public/image/Book-Cook-Logo.svg" width="104" height="104" alt=""><br>
  Book Cook
</h1>

<div align="center">

A personal cookbook for recipes worth making twice.

**[Open Book Cook](https://book-cook.vercel.app)** &nbsp;·&nbsp; [Install](#install) &nbsp;·&nbsp; [Run locally](#run-locally)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/book-cook-dark.webp">
  <img src="docs/book-cook.webp" alt="Six recipes in the desktop gallery, alongside a phone showing the ingredient checklist for spaghetti al pomodoro.">
</picture>

## In the kitchen

**Keep your version.** Choose **New Recipe**, add a photo and notes, then select **Recipe options → Save changes**. Find it later by name or a tag like `weeknight`.

**Check off ingredients.** Start a line with `[]` and a space. Tap a box or press `Space` to toggle it. Save the recipe to keep your progress.

**Plan the week.** Drag recipes onto the [meal planner](https://book-cook.vercel.app/meal-plan). Share your cookbook by email from **Settings → Sharing**.

## Install

Open [Book Cook](https://book-cook.vercel.app) and sign in with Google.

- **iPhone or iPad** — In Safari, tap **Share → Add to Home Screen**.
- **Android** — In Chrome, tap **⋮ → Add to Home screen → Install**.
- **Desktop** — Choose **Install** in the Chrome or Edge address bar.

## Run locally

You'll need [Node.js 22.14](.nvmrc) with Corepack, MongoDB Atlas, and a Google OAuth web client.

```sh
git clone https://github.com/czearing/book-cook.git
cd book-cook
corepack yarn@4.9.2 install --immutable
```

<details>
<summary>Configure Google sign-in and MongoDB in <code>.env</code></summary>

Add `http://localhost:3000/api/auth/callback/google` as an authorized Google redirect URI. Create `.env` in the project root with your cluster hostname, database credentials, and OAuth client details. Generate `NEXTAUTH_SECRET` with `openssl rand -base64 32`.

```dotenv
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
MONGODB_CLUSTER=
MONGODB_DB=book-cook
MONGODB_USER=
MONGODB_PASSWORD=
```

For cover uploads, configure [Cloudflare R2](src/lib/r2.ts). Optional [recipe processing](src/server/ai/model.ts) uses `OPENAI_API_KEY` or `AI_PROVIDER=google` with `GEMINI_API_KEY`.

</details>

Once `.env` is ready, run `corepack yarn@4.9.2 dev` and open [localhost:3000](http://localhost:3000).

<details>
<summary>Development commands</summary>

With Yarn 4, use `yarn lint`, `yarn test --runInBand`, and `yarn build`. Run `yarn analyze` to inspect the client bundle or `yarn storybook` to browse [components](src/stories/components) and [theme tokens](src/components/Theme/theme.module.css).

Run the recipe flows with local API fixtures:

```sh
yarn playwright install chromium
yarn test:e2e e2e recipe-tags recipe-options \
  recipe-header-alignment recipe-gallery-alignment --workers=1
```

</details>

[MIT License](LICENSE)
