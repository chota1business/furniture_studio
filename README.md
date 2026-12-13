# FlexForm Workshop — v1 prototype

## Quick trial
Open `index.html` in a desktop browser (or serve the folder with `python -m http.server 8080`). Select **Load sample chair** to see the sample parts and concept views. Upload a new photo, add a part, set its dimensions, and trace its outline and any holes. The manual mode needs no API key. Save/open project JSON locally. No login or cloud database is implemented.

## Deploy on Cloudflare Workers

1. In Workers & Pages, select **Create application**, connect GitHub, and select `chota1business/furniture_studio`.
2. Set the Worker name to `furniture-studio`, production branch to `main`, root directory to the repository root, build command to `npm run build:cloudflare`, and deploy command to `npx wrangler deploy`.
3. After deployment, open the Worker's **Settings → Variables and Secrets**. Add `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/app/apikey) and a long random `APP_ACCESS_CODE` as runtime secrets. Enter the workshop code in the app to enable photo analysis. The Worker uses `gemini-3.1-flash-lite` for photo analysis, as configured in `wrangler.jsonc`.
4. Open the `workers.dev` URL. Load the sample chair for a manual-mode smoke test, then upload a photo and test Gemini with the workshop code.

## OpenAI pilot and deployment verification

The analysis backend supports OpenAI as the default provider. Set the following in the Worker's **Settings → Variables and Secrets** (runtime, not build-time): `AI_PROVIDER=openai`, `OPENAI_MODEL` (a supported image-input and structured-output reasoning model available to your API project), `OPENAI_REASONING_EFFORT=medium`, and `OPENAI_API_KEY` as a secret. Keep `APP_ACCESS_CODE` as a secret. Gemini is used only if explicitly selected; no automatic paid retries or provider fallback are performed.

After a push to main, Workers Builds should execute the build and deploy commands above. Open the production Worker URL followed by `/api/analyze` in a browser (GET). The updated backend returns `version: provider-check-v2`, the selected provider/model, and whether the required runtime bindings are present. This check does not call either AI provider or validate the API key. A `POST required` response indicates that an older backend is still being served. Check Workers Builds separately from rollout history; rolling out an existing version does not fetch new GitHub source.

Never put API keys or workshop access codes in GitHub. Verify the live provider before spending credits. To transfer the pilot to the owner, replace the runtime OpenAI secret, deploy, verify and revoke the old key.

## Print workflow
- Reference views and sample are estimates; not orthographic reconstruction. Capture side/front/top straight-on photos with known dimensions in the same plane. Manual trace independently scales horizontal and vertical bounding extents; perspective is NOT corrected. Curves are polylines, not CNC-certified splines. Only planar parts are supported. Compound curves, hidden joints, joinery allowances, strength, load testing and fit require qualified manufacturer review.
- Set exact physical dimensions in inches for each contour; verify full outline, holes, thickness and mirror count. Stock thickness is a separate parameter. Verify structural webs, grain, joinery and stability using a prototype. Do not rely on automated checks to certify safety. Rail sizes are shoulder spans in demo; add joint allowances as appropriate.
- Draft proofs are visibly marked; approve before export. Approval is reset by edits. Each part copy has its own vector page including mirrored copies; page width is at least 11 inches and otherwise part width + 2 inches. Page height is part height + 6 inches. The part itself uses exactly 72 PDF points per inch. 100 mm square and dimensions are included on every page. PDF viewer preference is no print scaling, but printer settings can override it. Maximum 100 exported pages.
- Print at 100% / actual size, without stretching, fitting, cropping or rescaling. Ask the flex shop to preserve page size, print on stable material, and lay it flat. Measure BOTH axes of the 100 mm square and the complete part bounding dimensions with a tape; reject any distorted print. Trace onto scrap plywood and dry-fit before final material. Never cut unverified designs.

## Production roadmap (not included)
Accounts, cloud project history, approval roles, robust access/rate limits, automatic perspective correction, multi-view calibrated reconstruction, editable Bezier curves, DXF/CNC export, material nesting, structural testing and a production-grade assembly drawing engine. No live deployment is included in the supplied ZIP.
