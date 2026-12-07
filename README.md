# Viram Shah: Portfolio

The portfolio of Viram Shah, an Information Science student at Michigan State University with a background in IT support. It covers my experience and the web apps I'm building, with case studies on how each one came together.

**Live site:** <https://viram-portfolio-26.netlify.app/>

![The portfolio home page: a retro arcade-style layout with a pixel-font headline, a green sidebar menu, and a photo of a laptop showing code](images/readme-screenshot.jpg)

## Features

- **Retro arcade design.** Pixel fonts, framed "dialog box" panels, and chunky game buttons, built in plain CSS.
- **Light and dark mode.** A toggle that remembers your choice and follows your device setting until you pick one.
- **Typing headline.** The intro types itself out with [Typed.js](https://github.com/mattboldt/typed.js), and is skipped for anyone who turns off motion.
- **Mobile-first layout.** Five breakpoints (30, 40, 56, 72 and 90rem), from a single column on phones to a sticky sidebar on laptops.
- **Accessible by default.** Semantic landmarks, labeled sections, a skip link, visible focus styles, and color contrast that passes WCAG AA in both themes.
- **Project case studies.** Each project gets its own page covering the problem, the process, and the result.

## Built with

- HTML5 and CSS3 (Flexbox, Grid, custom properties)
- Vanilla JavaScript
- [Typed.js](https://github.com/mattboldt/typed.js) 2.1.0, loaded from cdnjs
- Google Fonts: Press Start 2P and VT323
- Deployed on [Netlify](https://www.netlify.com/) from the `main` branch

## Project structure

```text
.
├── index.html            Home page: intro, about, experience, projects, contact
├── projects/
│   └── scout.html        SCOUT case study
├── credits.html          Photo, font and code credits, and AI use
├── AI-USE.md             Record of AI tools used and what they did
├── css/
│   └── styles.css        All styles, mobile-first
├── js/
│   ├── theme.js          Light/dark mode toggle
│   └── typing.js         Typed.js headline settings
├── images/               Photos, screenshots, favicon
├── content.md            Content draft for the site
└── ACCESSIBILITY.md      Accessibility and validation audit
```

## Run it locally

No build step is needed. Clone the repo and open `index.html` in a browser, or serve the folder so links behave the way they do on Netlify:

```bash
git clone https://github.com/Vyro55ops/MI-349-Portfolio.git
cd MI-349-Portfolio
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Quality checks

| Check | Result |
|---|---|
| Lighthouse (mobile) | Performance 98, Accessibility 100, Best Practices 96, SEO 100 |
| Lighthouse (desktop) | Performance 100, Accessibility 100, Best Practices 96, SEO 100 |
| W3C HTML validator | No errors on any page |

Details are in [ACCESSIBILITY.md](ACCESSIBILITY.md).

## Credits

- Stock photos from [Unsplash](https://unsplash.com/), credited one by one on the [credits page](https://viram-portfolio-26.netlify.app/credits.html). Project screenshots are my own.
- Fonts: Press Start 2P by CodeMan38 and VT323 by Peter Hull, SIL Open Font License.
- Typed.js by Matt Boldt, MIT License.

## AI use

AI tools helped with parts of this project. What was used, for what, and the prompts are recorded in [AI-USE.md](AI-USE.md).

## Author

Viram Shah · [shahvir1@msu.edu](mailto:shahvir1@msu.edu) · [github.com/Vyro55ops](https://github.com/Vyro55ops)

Built for MI 349 at Michigan State University, Fall 2026.
