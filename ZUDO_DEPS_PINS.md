# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold

- repo: zudolab/zudo-doc
- what: generated doc-site scaffold with claudeSkills, selectively customized and drift-gated
- files: .claude/skills/zudo-doc-design-system/SKILL.md, .claude/skills/zudo-doc-translate/SKILL.md, .claude/skills/zudo-doc-version-bump/SKILL.md, pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root; packages/create-zudo-doc/templates/features/claudeSkills/files/ -> repo root
- track: releases
- pinned: b0f0fb050e16a83dac27368819f80029cb735ed2 (v19.1.1; published create-zudo-doc@19.1.1)
- updated: 2026-12-21
- notes: Reconciled host files against published create-zudo-doc@19.1.1. Template bytes under `source:` are unchanged from 17.0.1, so no host recopy was required. `scripts/setup-doc-skill.sh` matches that release byte for byte. CSS, tsconfig, check-links.js, favicons, home route, translate skill, version-bump skill, and the design-system skill match 19.1.1. Both doc routes use the 19.1.1 content-view stubs plus the generator's DocHistoryBoundary patch, the only allowlisted drift. `themePack` stays omitted so a light/dark site resolves to Graphite; do not restore Observatory or set `"default"` next to `"graphite"`. `claudeResources` is now `docSources` preset `claude-code` (`id: claude`, `root: .claude`); generated pages live under gitignored `src/content/docs/claude/`. Preserve dynamicPageTransition, Noto Sans JP head links, the Workers adapter, and `SKILL_NAME=slack-wisdom`. Engines are `>=26.15.0`. zfb 10 writes decoded UTF-8 output paths; this site's kebab-case routes needed no rewrite-rule change. Production and PR deploys use `cloudflare.config.ts` and `cf` 1.1.0 (`cf deploy` / `cf workers versions create`); `check:wrangler-pin` remains and skips while the gate is absent. `designTokenPanel` is off, so `@takazudo/zdtp` is not a direct dependency. TypeScript stays `^5.9.0` (this host already typechecked on 5.9; the 19.1.1 scaffold default is `^7.0.2`). Verified on Node 26.15.1 with pnpm 10.25.0: pin parity, template drift, wrangler-pin skip (gate absent), typecheck, build (112 pages, `data-theme-pack=graphite`), HTML validation, link check, category metadata, MDX format, and doc-history generate (108 files).
