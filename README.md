<a href="https://thetnaingoo2004.github.io/portfolio/"><img src="./docs/banner.svg" width="100%" alt="Thet Naing Oo, full-stack developer in Bangkok and winner of KBU Hackathon 2026. Each block tower is one of my public repositories."></a>

# My portfolio

**[Open the site](https://thetnaingoo2004.github.io/portfolio/)**

It has three demos you can try in the browser. Each follows the same rules as the real project's code, rewritten in JavaScript:

- **[KBYOU](https://github.com/ThetNaingOo2004/KBYou)**: 40 students press Join for 24 seats, with the database lock on or off.
- **[SupportPulse](https://github.com/ThetNaingOo2004/RAG-testing-)**: keyword and vector search compete, then combine.
- **[ParcelTrack](https://github.com/ThetNaingOo2004/parceltrack)**: a parcel that can't skip a delivery step.

## How it's built

Plain HTML, CSS and JavaScript. The 3D blocks are drawn with WebGL2, with no libraries and no build step. The page still works without 3D support and respects reduced-motion settings.

| Path | What it holds |
| :-- | :-- |
| `site/index.html`, `site/styles.css` | The page and its styles |
| `site/logic.js` | The rules behind the three demos |
| `site/app.js` | Menus, demos and scrolling |
| `site/scene.js` | The 3D blocks |
| `src/`, `public/` | The previous React version, no longer deployed |

## Run it

Open `site/index.html` in a browser. To run the tests:

```bash
cd site
node --test
```

A push to `main` runs the tests, then publishes `site/` to GitHub Pages.
