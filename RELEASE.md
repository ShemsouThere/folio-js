# Release folio-js

This repository is named `folio-js`. The published npm packages are `@folio-ontology/core` and `@folio-ontology/react`.

Do not publish until `pnpm install`, `pnpm typecheck`, `pnpm test`, and `pnpm build` succeed on `main`.

## 1. Push the repository to GitHub

The public GitHub repository is [https://github.com/ShemsouThere/folio-js](https://github.com/ShemsouThere/folio-js). From a clone of this project:

```bash
git checkout main
git pull origin main
git remote add github https://github.com/ShemsouThere/folio-js.git
git push -u github main
```

If `github` is already a remote, use `git remote set-url github https://github.com/ShemsouThere/folio-js.git` instead of `git remote add`. File bugs at [https://github.com/ShemsouThere/folio-js/issues](https://github.com/ShemsouThere/folio-js/issues).

## 2. Create the npm scope and publish

1. Sign in at [https://www.npmjs.com](https://www.npmjs.com).
2. Create the `@folio-ontology` organization, or choose another scope and rename the packages before publishing.
3. Log in from the terminal and publish both public packages:

```bash
npm login
pnpm install
pnpm build
pnpm -r publish --access public
```

`pnpm -r publish` skips private workspace packages such as the demo app. Confirm the tarballs first if you want a dry run:

```bash
pnpm --filter @folio-ontology/core pack --dry-run
pnpm --filter @folio-ontology/react pack --dry-run
```

Each tarball should include `dist` JavaScript, `.d.ts` types, `README.md`, and `LICENSE`.

## 3. Share with the FOLIO / ALEA Institute community

After the GitHub repository and npm packages are public:

- Point people to [https://github.com/ShemsouThere/folio-js](https://github.com/ShemsouThere/folio-js) and the npm packages `@folio-ontology/core` and `@folio-ontology/react`.
- Keep the FOLIO / ALEA Institute attribution in [NOTICES.md](./NOTICES.md). Ontology content remains CC BY 4.0.
- Mention the companion projects [`folio-python`](https://github.com/alea-institute/folio-python), [`folio-api`](https://github.com/alea-institute/folio-api), and [`folio-mcp`](https://github.com/alea-institute/folio-mcp).
- Invite ALEA Institute and the FOLIO community to review the SDK so it can sit alongside those official tools.
