# Viram Shah: Portfolio

The portfolio of Viram Shah, an Information Science student at Michigan State University with a background in IT support. It covers my experience and the web apps I'm building, with case studies on how each one came together.

**Live site:** <https://viram-portfolio-26.netlify.app/>

![The portfolio home page: a retro arcade-style layout with a pixel-font headline, a green sidebar menu, and a photo of a laptop showing code](images/readme-screenshot.jpg)

## Features

- Retro arcade look in plain CSS: pixel fonts, framed panels, and game-window cards
- Light and dark mode that remembers your choice
- A typing headline (Typed.js) that's skipped if you've turned off motion on your device
- Mobile-first layout with breakpoints at 30, 40, 56, 72 and 90rem
- Skip link, labeled landmarks and sections, visible focus styles, and WCAG AA contrast in both themes
- A case study page for each featured project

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
