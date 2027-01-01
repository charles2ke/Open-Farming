# Open-Farming

[![Sponsor](https://img.shields.io/badge/Sponsor-charles2ke-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/charles2ke)
How to get started with your own Organic Farming

## Website

This repository contains a [React](https://react.dev/) website, built with [Vite](https://vite.dev/), with a beginner's guide to organic farming. Each section of the page is a component in `src/components/`, and the styles are in `src/styles.css`.

Live site: https://charles2ke.github.io/Open-Farming/

To work on it locally, install [Node.js](https://nodejs.org/) 22.12 or later, then run:

```bash
npm install
npm run dev
# then visit the local URL it prints, usually http://localhost:5173
```

Other commands:

- `npm run build`: build the site into `dist/`
- `npm run preview`: serve the `dist/` build locally
- `npm run lint`: check the code with Oxlint

## Who the guide is for

Beginners growing on a balcony, allotment, back garden or smallholding. The planner's bed tools assume ground or raised beds; balcony growers can use the calendar, catalogue and journal, but should not rely on the bed spacing or plot-scale estimates for containers.

**Region and climate:** the guide is not written for one country. Some content leans towards East Africa (for example sukuma wiki). The calendar offers cold continental, cool temperate, warm temperate, Southern Hemisphere temperate and frost-free two-rainy-season zones. Zone dates are rough starting averages that you should replace with local ones. The meaning of "organic" in law differs by country.

## What is on the page

Guide sections, in order:

| Section | Component | Links to tools |
| --- | --- | --- |
| Why Go Organic? | `WhyOrganic` | |
| Getting Started in 6 Steps | `GettingStarted` | Soil, beds, calendar |
| Easy Starter Crops | `StarterCrops` | Crop catalogue |
| Natural Pest & Soil Tips | `Tips` | Bed planner, pest lookup |
| Organic Fertilizers | `Fertilizers` | Soil and compost |
| Healthy Foods by Country | `HealthyFood` | |
| Join the Community (form preview, nothing is sent) | `Contact` | |

Planner tools (between Healthy Food and Contact):

| Tool | Component |
| --- | --- |
| Planting calendar (print, `.ics` with optional reminders) and season checklist (print) | `Planner` |
| Searchable catalogue of beginner crops | `CropCatalogue` |
| Bed planner with rotation warnings and seed shopping list | `BedPlanner` |
| Soil test and amend flow, compost calculator | `Soil` |
| Pest and disease lookup (non-chemical controls) | `Pests` |
| Certification roadmap and record templates (CSV and print) | `Certification` |
| Startup budget estimator (you enter local prices) | `Budget` |
| Garden journal, data export and import | `Journal` |

There is no account or server. The calendar selection, checklist ticks, bed plan, budget and journal are saved in your browser's local storage; use **Export all my data** to back them up.

## Sources and data limits

Each guide section and most tools link to sources or further reading on the page.

- Crop spacing, days to harvest and calendar timings (`src/data/crops.js`) are approximate general values. They have not been verified row by row against a published table; see [Virginia Cooperative Extension 426-331](https://www.pubs.ext.vt.edu/426/426-331/426-331.html) and check your seed packet and local extension service.
- Zone frost and rain dates (`src/lib/calendar.js`) are illustrative averages, not station data.
- Lime rates: [UC ANR, Changing pH in Soil](https://ucanr.edu/sites/default/files/2010-07/27200.pdf).
- Composting: [US EPA, Composting at Home](https://www.epa.gov/recycle/composting-home).
- Conversion periods: [7 CFR 205.202](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-I/subchapter-M/part-205/subpart-C/section-205.202) and [EU Regulation 2018/848](https://eur-lex.europa.eu/eli/reg/2018/848/oj).
- "Further reading" links under the original guide text are for checking it; that text has not been audited line by line against them.

## Publishing to GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) builds the site and publishes `dist/` every time changes are pushed to `main`. To publish without a new commit, open the **Actions** tab, choose **Deploy static content to Pages** and click **Run workflow**.

One-time setup: in **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
