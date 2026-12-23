# ImagingIQ design and local browser review

[Local preview](http://localhost:3100/) · [Comparison gallery](http://127.0.0.1:3101/) · [Offline gallery](qa/index.html) · [Asset sources and prompts](ASSET_NOTES.md)

**Local review build** · The user requested a local checkpoint before any Vercel work. Deployment and the live review are **Pending** for every route. Keep the two local servers available for review.

**Latest refinement** · The shared content canvas now uses a wider 94% / 1,500px grid on wide screens, 94% on tablet and 12–14px side rails on mobile. Header and footer use the same width token, so cards, forms, workspaces and the footer align without the earlier wide-screen vacancy. The site now keeps the native system arrow and browser hand cursor so pointer behavior stays familiar and accessible across desktop and touch devices. The exact `IMAGE AND VISUAL CONTENT RULES` section from the supplied master prompt is preserved in `FINAL_MASTER_PROMPT.md`.

## How to read the evidence

A route link opens the before and after comparison for that page. Change the width there to compare the other seven sizes. Each image opens at full resolution. These captures are local, excluded from Git and the static export. The baseline is the project that was running here before the overhaul and may differ from the earlier deployment screenshots.

The desktop set is 1280 × 800, 1440 × 940 and 1920 × 1080. The tablet set is 768 × 1024 and 1024 × 840. The mobile set is 360 × 800, 390 × 844 and 430 × 932. The widths are Chrome viewport sizes. The mobile review used emulated widths on a computer.

**Verified** means the specified local check passed. **Failed** means a recorded defect still affects that check. **In Progress** means review or work is underway. **Pending** means the corresponding check is outstanding. The audit column documents inspection of the earlier version, including its defects. The local review covers the layouts and interactions below. Content sign-off, real devices, every possible network condition and external services are outside those results.

## Reference-driven revision · Verified locally

The 75 [interim renders](qa/reference-pass/results.json) had no transfer errors after moving the exported site to a single local Node server. Visual review failed for the shared footer, the mobile action layout and repeated diagrams. The earlier review is archived in qa/pre-shell-tracker.md. The [second review](qa/round2/results.json) covered 75 renders with the rebuilt floating header, footer, atlas worklist, overlay switch and original article artwork. It exposed incomplete final rows on mobile team and desktop library pages. After those fixes the eight-width capture, route, interaction, motion, link, 23-width layout and gallery checks passed. Full-size review of the third slide caught an edge on the illustrative overlay, and a radial mask now softens the perimeter. The updated export and gallery are the current local evidence. The supporting files are qa/after/results.json, qa/after/layout.json, qa/after/flows.json, qa/after/regress.json, qa/after/motion.json, qa/after/links.json, qa/gallery-check.json and qa/current-sheets/.

## Route matrix

| Page | Audit | Redesign | Desktop | Tablet | Mobile | Interaction | Visual review | Regression | Production |
|---|---|---|---|---|---|---|---|---|---|
| [/](http://127.0.0.1:3101/?page=home&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/solutions/](http://127.0.0.1:3101/?page=solutions&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/explainable-ai/](http://127.0.0.1:3101/?page=explainable-ai&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-studies/](http://127.0.0.1:3101/?page=case-studies&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-radiology-triage/](http://127.0.0.1:3101/?page=case-radiology-triage&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-clinician-loop/](http://127.0.0.1:3101/?page=case-clinician-loop&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-multi-site/](http://127.0.0.1:3101/?page=case-multi-site&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-longitudinal/](http://127.0.0.1:3101/?page=case-longitudinal&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-calcium/](http://127.0.0.1:3101/?page=case-calcium&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/case-drift/](http://127.0.0.1:3101/?page=case-drift&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insights/](http://127.0.0.1:3101/?page=insights&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-explainable-ai/](http://127.0.0.1:3101/?page=insight-explainable-ai&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-trust-feature/](http://127.0.0.1:3101/?page=insight-trust-feature&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-human-oversight/](http://127.0.0.1:3101/?page=insight-human-oversight&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-drift-monitoring/](http://127.0.0.1:3101/?page=insight-drift-monitoring&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-dicom-sr/](http://127.0.0.1:3101/?page=insight-dicom-sr&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/insight-saliency-attention/](http://127.0.0.1:3101/?page=insight-saliency-attention&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/team/](http://127.0.0.1:3101/?page=team&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/careers/](http://127.0.0.1:3101/?page=careers&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/about/](http://127.0.0.1:3101/?page=about&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/contact/](http://127.0.0.1:3101/?page=contact&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/privacy/](http://127.0.0.1:3101/?page=privacy&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/terms/](http://127.0.0.1:3101/?page=terms&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/cookies/](http://127.0.0.1:3101/?page=cookies&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |
| [/404/](http://127.0.0.1:3101/?page=404&w=1440) | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Verified | Pending |

## Current refinement checkpoint

- Hero scenes 02 and 03 now use single integrated dark medical-AI product surfaces with compact interactive docks. New synthetic CT worklist and brain MRI evidence-review visuals replace the earlier monitor-plus-white-panel treatment, so each scene reads as one polished product composition across desktop and mobile.
- The homepage now includes a connected scan-to-report visual, realistic evidence-review and worklist surfaces, a workflow principles ribbon, a trust surface and a clinical-judgment CTA banner. The scan-to-report section uses a framed stage and alternating left/right scroll reveals for its five numbered steps.
- The footer follows the supplied dark reference direction with a violet and blue ambient background, newsletter CTA, four navigation columns, standards links, social icon controls and an oversized low-contrast wordmark.
- The opening workflow scenes now use locally bundled AI workspace artwork with realistic workstation backplates for DICOM intake and evidence review. The brain hero remains the abstract anatomical lead, while the new homepage workflow and reading-room sections show the scan-to-report path with synthetic, privacy-safe product visuals.
- Image framing was changed across non-sprite photos and story cards to contain the full source frame inside a consistent panel. Intentional atlas and workplace sprite crops remain isolated to their sprite surfaces.
- Latest local verification completed against the wider export. Lint and build passed. The full capture covers all 25 public routes at eight widths, 200 renders in total, with zero capture, console, overflow or broken-image errors. Route regression passed all 25 screens with zero axe findings, user journeys passed all 39 checks, motion passed at 19 responsive widths with zero collisions, link audit passed with 141 unique internal destinations and 58 table-of-content anchors, the 23-width layout check passed, and the gallery check passed on desktop and mobile. The current contact sheets are in `qa/current-sheets/` and the raw evidence is in `qa/after/`.
- Production remains Pending by design. No Vercel deployment was performed.

## Page findings

Every page shares the light fixed-color navigation, keyboard focus treatment, footer, assistant, form contrast and responsive typography. The footer now uses a dark premium newsletter treatment with Product, Company, Trust and Talk to us columns, LinkedIn, X, GitHub and YouTube controls, a large brand wordmark and direct contact links. LinkedIn points to the verified Imaging IQ company profile. X, GitHub and YouTube remain labelled search destinations until official profiles are supplied.

| Page | Earlier issue | Change reviewed | Publication review still needed |
|---|---|---|---|
| [/](http://localhost:3100/) | The opening headline dominated the screen and the scan journey was repeated. | Three illustrated scenes, two hotspots, a clinical facts row, one five-stage walkthrough and linked product and evidence sections. | Confirm quote, compliance claims and visual rights. |
| [/solutions/](http://localhost:3100/solutions/) | A faint backdrop and static previews made six modules hard to compare. | Jump links, a hands-on reference MRI, an editable example draft, sorting, measurements and integration diagrams. | Verify any product capability claims before publication. |
| [/explainable-ai/](http://localhost:3100/explainable-ai/) | The visual was a tilting stock image with a study identifier. | The educational atlas has axial, coronal and oblique views. Drag, keyboard, range and reset controls change frames. | Educational use only. |
| [/case-studies/](http://localhost:3100/case-studies/) | Large heading and equal cards buried the first result. | Featured study, six categories, search, results, recovery and metric cards. | Confirm supplied outcomes. |
| [/case-radiology-triage/](http://localhost:3100/case-radiology-triage/) | Overlay text and repeated statistics competed with the result. | Dedicated review photograph, turnaround metric, pilot length and linked sections. | Validate the metric and attribution. |
| [/case-clinician-loop/](http://localhost:3100/case-clinician-loop/) | A generic lead and unrelated secondary numbers obscured sign-off. | Neurology-specific cover, evidence-linked percentage and clinician review sequence. | Validate the metric and attribution. |
| [/case-multi-site/](http://localhost:3100/case-multi-site/) | Facility rollout details were hard to find. | Network operations artwork, facility count and network rollout summary. | Validate the metric and attribution. |
| [/case-longitudinal/](http://localhost:3100/case-longitudinal/) | The cohort and earlier detection figure were separated. | Imaging review cover and cohort context beside the primary measure. | Validate the metric and attribution. |
| [/case-calcium/](http://localhost:3100/case-calcium/) | Unrelated stat blocks weakened the latency example. | Cardiology cover, median latency, and 96-slice study context. | Validate the metric and attribution. |
| [/case-drift/](http://localhost:3100/case-drift/) | Monitoring and per-case results had the same hierarchy. | Monitoring screen, F1 and deployment cohort summary. | Validate the metric and attribution. |
| [/insights/](http://localhost:3100/insights/) | Repeated title and large empty introduction delayed article discovery. | One editorial feature, five further articles, topic filters, text search and newsletter. | Editorial approval of copy and read times. |
| [/insight-explainable-ai/](http://localhost:3100/insight-explainable-ai/) | The same article body appeared across all six topics. | Distinct section links, clinical review image and example evidence checks. | Editorial and medical review. |
| [/insight-trust-feature/](http://localhost:3100/insight-trust-feature/) | An identical generic note omitted the reliability theme. | Reliability and failure-state sections, byline and share feedback. | Editorial and medical review. |
| [/insight-human-oversight/](http://localhost:3100/insight-human-oversight/) | Repeated copy and weak reading hierarchy. | Workflow-specific review stages and linked table of contents. | Editorial and medical review. |
| [/insight-drift-monitoring/](http://localhost:3100/insight-drift-monitoring/) | Generic body lacked monitoring context. | Monitoring illustration and notes on cohorts, signals and follow-up. | Editorial and medical review. |
| [/insight-dicom-sr/](http://localhost:3100/insight-dicom-sr/) | A long headline crowded the cover and the text was boilerplate. | Separate text and image, an interoperability note and linked sections. | Editorial and medical review. |
| [/insight-saliency-attention/](http://localhost:3100/insight-saliency-attention/) | The generic template obscured the comparison. | Imaging cover, comparison sections and related reading. | Editorial and medical review. |
| [/team/](http://localhost:3100/team/) | Initials and repeated descriptions gave every role the same prominence. | CEO and VP lead a directory of 18 people grouped by function. Phone layouts use a paired portrait grid. | Illustrative portraits. Confirm groups and replace with approved photos. |
| [/careers/](http://localhost:3100/careers/) | The opening, benefits, list and form lacked distinct hierarchy. | Workplace lead, functional role filters, metadata, application links, benefits and form. | Confirm openings, compensation and contact address. |
| [/contact/](http://localhost:3100/contact/) | Repeated introductory space, faint fields and duplicated channels hid the form. | Contrasting fields, visible labels and validation, consent, direct channels and office information. | Confirm supplied phone and addresses. |
| [/privacy/](http://localhost:3100/privacy/) | Weak metadata and an unwieldy mobile sidebar. | Compact introduction, linked section navigation and narrower reading column. | Company review of legal text. |
| [/terms/](http://localhost:3100/terms/) | A long heading pushed the agreement below the fold. | Document icon, compact title, numbered sections and anchors. | Company review of legal text. |
| [/cookies/](http://localhost:3100/cookies/) | Sparse introduction and low-contrast links. | Aligned preferences, categories, details and in-page navigation. | Company review of legal text. |
| [/404/](http://localhost:3100/404/) | Default error page provided limited recovery. | Branded illustration and routes home or to contact. Missing URL response also tested. | Check the production host’s missing-page behavior after approval. |

## Evidence and refinement history

- [Baseline](qa/before/results.json) · 200 Chrome captures before the overhaul. Reduced motion and a visibility override for reveal elements made the offscreen content visible for full-length comparison. The browser reported an invalid social SVG and a missing resource. The header, contrast, repeated content, disconnected graphics and text scale were evaluated on the rendered pages.
- [First pass](qa/review/results.json) · 200 captures. Review flagged portrait seams, the chat button crowding narrow pages, unbalanced staff rows and shifts on filter changes. Reworked the portraits, grid, header action positions and library layout.
- [Further review](qa/refinement/results.json) · 200 additional captures. A separate motion run caught a blank MRI plane and a missed load event after hydration. All three atlas images now decode on mount. The last visual pass changed the neurology and cardiology covers and removed duplicate latency and F1 values from the fact strips, retaining study size and cohort context. The demo now shows the edited finding on acceptance and rejects an empty draft.
- [Final captures](qa/after/results.json) · 200 full-page JPGs across all eight widths. Zero failed loads, broken images, page or console errors, measured page overflow or flagged element overflow. Oversized layers intentionally cropped inside photos and the atlas are excluded from element overflow checks. Captures use reduced motion, font readiness and forced image loading. Reviewed compositions on [current contact sheets](qa/current-sheets/) and [before/after gallery](http://127.0.0.1:3101/) and inspected individual pages and crops for text, contrast, image boundaries and overlap. Full-page static screenshots show one state of the sticky walkthrough.
- [Route regression](qa/after/regress.json) · 75 checks across 25 pages at 1440, 768 and 390. Tested scroll position of sticky navigation, keyboard dropdowns, Escape, assistant and invalid newsletter email. No browser errors or broken on-page anchors. The desktop axe scan for WCAG 2 A, 2 AA, 2.1 AA and 2.2 AA tags reported zero violations on all 25 screens. Automated checks cover a subset of accessibility requirements.
- [User journeys](qa/after/flows.json) · 39 checks passed at 1440, 768 and 360. Tested scene controls, hotspot, play/pause, review demo, sorting, atlas drag, reset and keyboard movement, workflow, library filtering, no-results recovery, details navigation, assistant replies, roles, consent and form validation. Test-only interception of mailto assignments verified entered addresses and destinations. No emails were sent.
- [Motion](qa/after/motion.json) · Verified opening animation, hotspot hover, sequential activation of all five desktop scroll stages, zero animations in the reduced-motion opening, image content in the three rendered atlas planes and header bounds at 19 widths. Examples include [hover](qa/after/home-hover.png), [workflow](qa/after/step-1.jpg), [axial](qa/after/Axial.png), [coronal](qa/after/Coronal.png) and [orbit](qa/after/Orbit.png).
- [Links](qa/after/links.json) · 141 unique internal destinations, zero missing targets. Clicked 58 contents anchors at 390 pixels and verified 12 copy actions with an isolated clipboard. Confirmed all 24 sitemap entries, robots, site icon, atlas attribution and a genuine HTTP 404 on an unknown path. The static error view itself was captured at /404/.
- [Build](qa/build.log) and [lint](qa/lint.log) passed. Migrated the retired Next lint command to ESLint with Next and TypeScript rules. npm reports peer-version warnings from older lint plugins with ESLint 10 and the Next build ignores an unrelated parent pnpm workspace file. No runtime libraries or API integrations were added. The comparison gallery was tested in Chrome at desktop and mobile widths, including page and width selectors, hero scene links, footer links and decoded image dimensions.

## Reference review

[Source inventory](qa/research/index.json) and [screenshots](qa/research/) are stored locally. All 47 listed Yarvix URLs loaded. Reviewed the opening screens for all 47 at desktop and the first 15 at mobile along with heading, navigation and footer structure. This was a visual reference study. Interaction testing was performed on ImagingIQ. The design draws on the compact header, people-led company pages, visible primary actions, project images, service sections and article navigation. No Yarvix code or image assets were transplanted.

| Additional reference | Design cue used in the review |
|---|---|
| Rad AI | Put the radiology workflow and intended reader in the opening view. |
| Aidoc | Pair a short statement with a human clinical scene. |
| Viz.ai | Place useful evidence near the product message. |
| Tempus | Keep annotations on a single central illustration restrained. |
| Hinge Health | Use a human subject and deliberate mobile image crops. Reviewed the mobile render. |
| Linear | Allow visitors to manipulate a product example. |
| Stripe | Separate the primary action from the supporting path. |
| Vercel | Group technical capabilities into a compact horizontal row. |
| Framer | Edit the opening type and preserve a simple hierarchy. |
| Scale AI | Limit competing calls to action. |
| Lunit | Make the clinical discipline immediately clear. |
| Qure.ai | Organize modules around a care pathway. |
| deepc | Show the clinical setting alongside technical infrastructure. |

Annalise returned 403 and was excluded.

## Review limitations and handoff

- The project data still supplies the people, roles, job descriptions, legal text, article metadata and primary case claims. Copy and headings were shortened, repeated sections consolidated and six topic-specific article drafts substituted for identical boilerplate. The original slugs and bylines remain. Review the draft articles, reading times, clinical claims, quote permissions and compliance language before publishing. No clinical validation was performed.
- Team portraits and the workplace and brain illustrations are generated stand-ins. Company-approved staff photography and editorial image rights are outstanding. The atlas is an educational population average. The other product displays are illustrative examples.
- Forms prepare email in a visitor’s mail client. No delivery, inbox access or subscription service was tested. The supplied hello@imagingiq.ai and +91 98765 43210 remain in place. The public contact page lists contact@imagingiq.ai. Verify the preferred address and phone, and supply official profile links to replace search destinations.
- This gallery, all captures and logs are stored on this machine under qa/. To restart the site, use npm run build followed by npx serve out -l 3100. For the local evidence gallery, run python3 -m http.server 3101 --bind 127.0.0.1 --directory qa or open qa/index.html directly.
- To rerun the checks, use npm install --prefix scripts/ui and local Chrome. Run npm run lint and npm run build. With the export served on 3100, use node scripts/ui/shots.cjs after, then run regress.cjs, flows.cjs, motion.cjs and links.cjs from the same script folder with the same after argument. Keep the baseline untouched. Inspect the captures and update the matrix after any changes.
- **Pending** · Local review is complete. Await explicit local approval before deploying. After approval, resolve any requested changes, run local verification, deploy through the existing Vercel project, point the test scripts at the new live origin, repeat all widths into a separate qa/production folder, check real missing URLs, revisit forms without sending messages, inspect the live screenshots and update the production column with evidence.
