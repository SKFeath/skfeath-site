# skfeath portfolio

Personal portfolio and CV of **Shoeb Khandaker**: entry-level DevOps, cloud and QA engineer, CSE graduate (East West University, December 2026).

## Pages

| File | What it is |
|---|---|
| `index.html` | Overview and CV: profile, main projects, other projects, what I'm looking for, education |
| `wasmfaas.html` | Case study: WasmFaaS, my A+ capstone serverless platform |
| `soultie.html` | Case study: Soultie, the live chat platform I build and run |
| `site.css`, `site.js` | Shared styles and the small scroll animations |

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Hosted on **Cloudflare Pages**, connected to this repository:

- Build command: *(none)*
- Build output directory: `/`
- Every push to `main` publishes the site automatically.

`_headers` sets security and caching headers on Cloudflare Pages.
