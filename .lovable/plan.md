# Plan: Add Naija Health Buddy to Portfolio

Add the Naija Health Buddy project (live at www.getveridia.app) as a new featured entry in the Portfolio page, positioned to support a Product Manager job application showcasing end-to-end AI product building.

## Steps

1. **Capture project screenshot**
   - Fetch a screenshot of `https://www.getveridia.app` and save it as `src/assets/portfolio/naija-health-buddy.png` for the portfolio card image.

2. **Add new project entry in `src/pages/Portfolio.tsx`**
   - Import the new image at the top.
   - Insert a new project object near the start of the `projects` array (so it appears prominently), with:
     - **Title:** "Naija Health Buddy — Veridia"
     - **Category:** "Health & Wellness" (already in filters)
     - **Description (PM-flavored, end-to-end AI build):** "An AI-powered health companion built for Nigerians — providing trusted, localized health information, symptom guidance, and lifestyle support sourced from WHO, CDC, FMOH Nigeria, Mayo Clinic, NIH MedlinePlus, and other authoritative bodies. Conceptualized, designed, and shipped end-to-end as a solo product build leveraging AI."
     - **Tags:** `['AI Product', 'HealthTech', 'Nigeria', 'End-to-End Build', 'Product Management', 'Solo-Built']`
     - **URL:** `https://www.getveridia.app`

3. **Optionally surface on the Home preview**
   - `src/components/PortfolioPreviewSection.tsx` shows 4 featured projects. Decision needed (see Open Question) on whether to swap one for Naija Health Buddy here too.

## Technical Notes

- No new categories needed — "Health & Wellness" already exists in the filter list.
- No schema or backend changes; pure presentation.
- Image asset will live alongside other portfolio screenshots in `src/assets/portfolio/`.

## Open Question

Should Naija Health Buddy also replace one of the 4 cards in the homepage `PortfolioPreviewSection` (currently DDO, Innerspace, Ecopath, Everything Household)? If yes, which one to swap? I'll confirm before editing the home preview.
