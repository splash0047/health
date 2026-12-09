# Portfolio reliability review — 9 December 2026

## Changes
- Restrict notebook downloads to the eight shipped notebook filenames; traversal and arbitrary JSON file requests now return 404.
- Read notebooks asynchronously and return stable errors.
- Centralize all browser prediction/image-upload origins in `NEXT_PUBLIC_API_BASE_URL`; retain the local development default and document build-time configuration.
- Replace the removed `next lint` command and incompatible legacy ESLint configuration with the ESLint flat configuration supplied by the installed Next.js version.
- Add notebook-route tests and CI for those tests, TypeScript and changed-route lint.

## Validation
- `npm test`: **2 passed**, covering a real bundled notebook and six invalid filename forms.
- `npx tsc --noEmit`: passed.
- Targeted lint for the notebook route, backend URL helper and ESLint config: passed.
- Full lint: **29 existing errors and 145 warnings** before the final helper addition/config warning cleanup; these are not suppressed by the new workflow.
- `npm run build`: blocked downloading Inter from Google Fonts in this environment. No successful full build is claimed.

## Portfolio wording and remaining work
“Built an educational Next.js and FastAPI application with tabular disease
prediction models, interactive visualizations and model-analysis notebooks.”
This linked repository is not a Streamlit application. The supplied >90%
accuracy claim and README percentages were not independently reproduced in this
review and should not be presented as clinical performance.

Legacy Next API prediction routes remain inconsistent with the direct FastAPI
screens: the diabetes route refers to an absent `code/diabetes_predictor.py`,
and other legacy routes use localhost:8000. They need consolidation with the
FastAPI schema. Model loading, dataset provenance, evaluation splits and all
prediction endpoints require end-to-end validation before deployment. The API
origin setting alone does not deploy a backend. Avoid sending real patient data
to an unreviewed deployment.
