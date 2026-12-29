import { defineConfig } from "zfb/config";
import { zudoDoc } from "@takazudo/zudo-doc/config";

export default defineConfig(
  zudoDoc({
    chromeBindingsModule: "./src/chrome-bindings.tsx",
    siteName: "zudo-slack-wisdom",
    siteDescription: "Slack developer knowledge base with a Cloudflare Worker backend editorial stance, for me and AI agents",
    // themePack omitted on purpose. On a light/dark site an omitted pack
    // resolves to Graphite, the current scaffold default. Classic is the
    // explicit slug "classic". "default" is only an alias of Graphite, and
    // listing it beside "graphite" fails the build.
    // Must be explicit: zudo-doc defaults `logo` to "auto", which silently
    // renders a generated mark seeded by siteName instead of this site's own.
    // The asset is a flat fill:#fff silhouette by design — it is consumed as a
    // `bg-fg` CSS mask (its own colors are discarded), not painted directly.
    logo: "/img/logo.svg",
    // siteUrl host MUST match the production custom domain in
    // cloudflare.config.ts.
    siteUrl: "https://zudo-slack-wisdom.takazudomodular.com",
    locales: {
      ja: {
        label: "JA",
        dir: "src/content/docs-ja",
      },
    },
    githubUrl: "https://github.com/Takazudo/zudo-slack-wisdom",
    metaTags: {
      description: true,
      keywords: "slack, api",
      ogImage: "/img/ogp.png",
      ogSiteName: true,
      twitterCard: false,
    },
    // Noto Sans JP webfont for JA + Latin body text. Emitted as real <head>
    // links (preconnect + async stylesheet); never load the font via CSS
    // @import — CSS bundling can push it past the first style rule and
    // the browser silently drops it.
    head: {
      preconnect: [
        { href: "https://fonts.googleapis.com" },
        { href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
      ],
      stylesheets: [
        {
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&display=swap",
          async: true,
        },
      ],
    },
    // Cloudflare Workers adapter — required so `pnpm build` emits
    // dist/_worker.js; the default is a pure static build that would break
    // `cf deploy`.
    adapter: "@takazudo/zfb-adapter-cloudflare",
    llmsTxt: true,
    cjkFriendly: true,
    sidebarResizer: true,
    sidebarToggle: true,
    tocToggle: true,
    imageEnlarge: true,
    dynamicPageTransition: true,
    docHistory: true,
    docSources: [
      { id: "claude", preset: "claude-code", root: ".claude" },
    ],
    defaultLocaleOnlyPrefixes: ["/docs/claude/"],
    footer: {
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://x.com/Takazudo">Takazudo</a>. Built with <a href="https://zudo-doc.takazudomodular.com/">zudo-doc</a>. Enjoy synth on <a href="https://takazudomodular.com/">Takazudo Modular</a>.`,
    },
    headerNav: [
      {
        label: "Getting Started",
        path: "/docs/getting-started",
        categoryMatch: "getting-started",
      },
      {
        label: "Worker Backend",
        path: "/docs/worker-backend",
        categoryMatch: "worker-backend",
      },
      {
        label: "Flue",
        path: "/docs/flue",
        categoryMatch: "flue",
      },
      {
        label: "Messaging",
        path: "/docs/messaging",
        categoryMatch: "messaging",
      },
      {
        label: "Events",
        path: "/docs/events",
        categoryMatch: "events",
      },
      {
        label: "Lists",
        path: "/docs/lists",
        categoryMatch: "lists",
      },
      {
        label: "Data Surfaces",
        path: "/docs/data-surfaces",
        categoryMatch: "data-surfaces",
      },
      {
        label: "Claude",
        path: "/docs/claude",
        categoryMatch: "claude",
        versioned: false,
      },
    ],
    headerRightItems: [
      {
        type: "component",
        component: "github-link",
      },
      {
        type: "component",
        component: "theme-toggle",
      },
      {
        type: "component",
        component: "search",
      },
      {
        type: "component",
        component: "language-switcher",
      },
    ],
  }),
);
