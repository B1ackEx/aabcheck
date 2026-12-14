# AabCheck

AabCheck is a university Innovation & Entrepreneurship startup concept for a Lahore pilot. Each participating filtration station gets one web page with its latest laboratory report. A QR code at the refill point opens that page, so people can read the report before they fill their bottle.

This repository is the project website. It is a prototype: no real station, report or result is shown.

- **Live site:** https://B1ackEx.github.io/aabcheck/
- **Repository:** https://github.com/B1ackEx/aabcheck

## What the site contains

1. Hero with an illustrated station profile (empty fields, clearly marked as an illustration)
2. How / Why / What questions, with two cited context figures
3. The 3-I model: idea, implementation, impact (projected target kept apart from verified results)
4. Four innovation types as keyboard-accessible tabs (AabCheck is architectural)
5. Founder role: entrepreneur
6. Revenue diagram: who pays whom, with a trust rule
7. Early-interest form with validation

## Tech

Plain HTML, CSS and JavaScript. No framework, no build step, no backend.

| File         | Purpose                                                        |
| ------------ | -------------------------------------------------------------- |
| `index.html` | Page structure and content                                     |
| `style.css`  | All styling, responsive layout, focus and reduced-motion rules |
| `script.js`  | Innovation tabs and form validation                            |

Only external resource: Google Fonts (Bricolage Grotesque, Public Sans). System fonts are the fallback if it fails to load.

## Works on phone and laptop

- Layout adapts at 900 px and 560 px widths
- Touch-sized buttons and inputs (at least 42 px tall)
- Tabs work with arrow keys, Home and End
- Visible keyboard focus
- Animations are turned off for people who set reduced motion

## Form behaviour

The form checks name, email and role in the browser. It has no backend, so nothing is sent or stored. Real sign-ups would need a server endpoint or hosted form service, storage for the entries and a privacy notice.

## Honesty notes

- Targets (such as 100 verified profiles) are proposals, not results
- Revenue partners and amounts are proposals; none is confirmed
- AabCheck does not test or certify water

## Run locally

Open `index.html` in a browser. Or, with VS Code, use the Live Server extension.

## Publish

Hosted with GitHub Pages: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.

## Sources

- UNICEF / WHO JMP drinking-water data: https://data.unicef.org/topic/water-and-sanitation/drinking-water/
- PCRWR: https://www.pcrwr.gov.pk/
