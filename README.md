# Xinrun Li (李欣润) — Personal Website

Modern minimalist bilingual (中文 / English) personal resume and engineering portfolio built with zero-dependency HTML, Vanilla CSS, and JavaScript.

## Structure

- `index.html` — Semantic page shell & SEO metadata
- `styles.css` — Light / Dark design system and responsive layout
- `data.js` — All bilingual resume content, metrics, projects, and open-source entries
- `app.js` — Bilingual rendering, theme toggle, project architecture tabs, copy-email toast, and scroll-spy

## Adding GitHub Open-Source Projects Later

Open `data.js` and add items to `SITE_DATA.zh.openSource.items` and `SITE_DATA.en.openSource.items`:

```js
items: [
  {
    name: "my-agent-project",
    repoUrl: "https://github.com/brandlee1019/my-agent-project",
    description: "Short description of the project.",
    language: "Python",
    tags: ["LangGraph", "MCP", "RAG"]
  }
]
```

The **Open Source** section automatically switches from the placeholder banner to a responsive repository grid as soon as `items` is non-empty.

## Deploying to Cloudflare Pages (`xinrun.win`)

1. Push this repository to GitHub (`brandlee1019/my-website`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select `brandlee1019/my-website`.
3. Leave **Build command** empty and set **Build output directory** to `/` (root).
4. Under **Custom domains**, add `xinrun.win` (and optionally `www.xinrun.win`). Cloudflare will automatically configure DNS and SSL.
