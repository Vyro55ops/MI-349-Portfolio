# Accessibility Audit

Audit of the portfolio site at <https://viram-portfolio-26.netlify.app/>.

## Lighthouse

| Date | Device | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| November 5, 2026 | | | 100 | | |
| December 6, 2026 | Mobile | 98 | 100 | 96 | 100 |
| December 6, 2026 | Desktop | 100 | 100 | 96 | 100 |

The new pages (`projects/scout.html` and `credits.html`) also score 100 for accessibility on mobile.

![Lighthouse accessibility score of 100](images/accessibility-score-100.png)

## W3C validation

- **HTML:** `index.html`, `credits.html` and `projects/scout.html` pass the [Nu HTML Checker](https://validator.w3.org/nu/) with no errors or warnings.
- **CSS:** the W3C CSS validator flags some modern CSS it doesn't support yet: `var()` inside shorthands, `color-scheme`, `text-underline-offset`, `subgrid`, and alt text in `content` (`content: "x" / ""`). These are valid CSS and work in current browsers.

## What the site does for accessibility

- **Landmarks:** one `header`, `nav` (labeled "Main"), `main` and `footer` on every page. Each `section` is labeled by its heading with `aria-labelledby`.
- **Skip link:** the first Tab stop jumps straight to the main content.
- **Headings:** one `h1` per page, then `h2` and `h3` in order with no skipped levels.
- **Images:** every content image has descriptive alt text and a width and height, so the page doesn't jump while it loads.
- **Color contrast:** every text color passes WCAG AA (4.5:1) in both dark and light mode.
- **Keyboard:** all links and buttons can be reached with Tab and show a visible focus outline.
- **Motion:** the typing headline, image tilts and button animations are turned off when the device asks for reduced motion. The blinking cursor stops after 3 seconds (WCAG 2.2.2).
- **Screen readers:** the typing headline is read in full, never half-typed. Decorative symbols (stage numbers, arrows, hearts) are hidden from screen readers.
- **Theme toggle:** a real `button`, added by JavaScript so it never appears when it can't work.

## Manual testing

<!-- TODO (Viram): fill in after testing, then delete this comment -->

- [ ] Keyboard only: tabbed through every page, all controls reachable and focus always visible
- [ ] Screen reader (VoiceOver or NVDA): landmarks, headings and images announced correctly
- [ ] Zoom to 200%: no text cut off or overlapping
- [ ] Real phone: layout and tap targets checked on (device name)
