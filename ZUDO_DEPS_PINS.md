# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold

- repo: zudolab/zudo-doc
- what: generated doc-site scaffold with claudeSkills, selectively customized and drift-gated
- files: .claude/skills/zudo-doc-design-system/SKILL.md, .claude/skills/zudo-doc-translate/SKILL.md, .claude/skills/zudo-doc-version-bump/SKILL.md, pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root; packages/create-zudo-doc/templates/features/claudeSkills/files/ -> repo root
- track: releases
- pinned: 1add3753a4654054834f7903d51eba4978ec4630 (v17.0.1; published create-zudo-doc@17.0.1)
- updated: 2026-12-14
- notes: Reconciled host files against published create-zudo-doc@17.0.1. `scripts/setup-doc-skill.sh` already matched that release byte for byte. The design-system skill was recopied (docs host `zudo-doc.zudolab.dev`, find-in-page wording removed). CSS, tsconfig, check-links.js, favicons, home route, translate skill, and version-bump skill match 17.0.1. Both doc routes use the 17.0.1 content-view stubs plus the generator's DocHistoryBoundary patch, the only allowlisted drift. `themePack` stays omitted so a light/dark site resolves to Graphite; do not restore Observatory or set `"default"` next to `"graphite"`. `claudeResources` is now `docSources` preset `claude-code` (`id: claude`, `root: .claude`); generated pages live under gitignored `src/content/docs/claude/`. Preserve dynamicPageTransition, Noto Sans JP head links, the Workers adapter, and `SKILL_NAME=slack-wisdom`. Engines are `>=26.13.1`. zfb 9 removed the wrangler preview gate. Production and PR deploys use `cloudflare.config.ts` and `cf` 1.1.0 (`cf deploy` / `cf workers versions create`); `check:wrangler-pin` remains and skips while the gate is absent. `designTokenPanel` is off, so `@takazudo/zdtp` 0.11.1 is not a direct dependency. Verified on Node 26.15.0 with pnpm 10.25.0: pin parity, template drift, wrangler-pin skip (gate absent), typecheck, build (112 pages, `data-theme-pack=graphite`), HTML validation, link check, category metadata, MDX format, doc-history generate (108 files), and Workerd preview.
