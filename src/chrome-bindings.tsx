import { defineChromeBindings } from "@takazudo/zudo-doc/chrome-bindings";

export const chromeBindings = defineChromeBindings({
  // Keep the generated trees, but stop Broaden at each header section.
  sidebarsConfig: {
    "getting-started": { items: [], scopeRoot: "configured" },
    "worker-backend": { items: [], scopeRoot: "configured" },
    flue: { items: [], scopeRoot: "configured" },
    messaging: { items: [], scopeRoot: "configured" },
    events: { items: [], scopeRoot: "configured" },
    lists: { items: [], scopeRoot: "configured" },
    "data-surfaces": { items: [], scopeRoot: "configured" },
    claude: { items: [], scopeRoot: "configured" },
  },
});
