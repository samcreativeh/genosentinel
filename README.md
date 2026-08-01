# GenoSentinel

Antimicrobial resistance (AMR) gene surveillance dashboard. Tracks newly submitted bacterial genomes, screens for known resistance genes, and briefs the changes — automatically.

This repo is the **front end** of a two-part project:
- An **n8n workflow** pulls new isolate data from NCBI Pathogen Detection, parses and dedupes it, stores it, and generates a daily plain-English briefing via the Claude API.
- **This dashboard** displays that data. It currently ships with `sample-data.json` as placeholder data so it's viewable standalone — swap in a live endpoint once your n8n workflow is writing to a real database.

## Why this exists

Most AMR surveillance still runs on manual literature review and static reports. This project automates the detection-to-briefing loop, so new resistance patterns surface days or weeks before they'd show up in a publication.

## Running it locally

Because the page fetches `sample-data.json` via `fetch()`, opening `index.html` directly (`file://`) will fail silently in most browsers due to CORS. Run a tiny local server instead:

```bash
cd genosentinel
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Under "Build and deployment," set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`
4. Save — your dashboard will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two

## Connecting real data

Replace the `fetch('sample-data.json')` call in `script.js` with a call to wherever your n8n workflow is writing results (an Airtable API endpoint, a small backend reading from Postgres, etc.), matching the same field shape used in `sample-data.json`.

## Stack

Plain HTML / CSS / JS — no build step, no framework, so it deploys to GitHub Pages as-is.

## Disclaimer

Portfolio / demonstration project. Not validated for clinical, public health, or epidemiological decision-making.
