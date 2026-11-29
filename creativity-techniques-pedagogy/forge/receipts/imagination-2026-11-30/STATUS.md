# Imagination series: source and forge status

Date: 2026-11-29 (forge completion pass). Intended placement: two Monday sessions, two hours each. These are cross-cutting master lectures supporting official U2/U3/U6 practice; they are **not** new guide CONTENIDOS or invented course hours.

## Sequence

1. Michael Chekhov: imagined body, psychological gesture, quality and atmosphere. Studio translation labelled as **course analogy**: imagined centre/silhouette → movement quality → drawn form. Two hours.
2. Gaston Bachelard: image change; material imagination and resistance; against/in. Bounded philosophical entry — not a survey. Two hours.

## Research (re-verified this pass)

### Chekhov

- Book newly ingested 2026-11-28: Ahmes coat `ca10635e` (`chekhov-ingest.log`).
- **Citation corrections (printed ≠ pdf_order):**
  | Claim | Discarded pin | Retained pin | Node | Folio check |
  | --- | --- | --- | --- | --- |
  | Imaginary Body | (Chekhov 1991, 36) = Preface pdf_order | **(Chekhov 1991, 99–100)** | `71fc810d…`, `7dcd4848…`, `e1e051f8…` | pdftotext folios 99–100 |
  | Atmosphere | (Chekhov 1991, 69) = pdf_order | **(Chekhov 1991, 26)** | `72c409d6…` | folio “26” on PDF sheet 69 |
  | Psychological Gesture | — | **(Chekhov 1991, 58–61)** | `0e90ec75…` | ch. opens 58; guiding line p. 61 |
  | Qualities | — | **(Chekhov 1991, Preface)** | `0783ae50…` | roman Preface; section locator |
- Evaluator-safe resolution confirmed via `vault.py cite` for the retained nodes.
- No completed Chekhov Profield harvest claimed. Athanor/DevIAC hits remain discovery only.

### Bachelard

- Field run: `~/src/profield/runs/philosophy-of-imagination/20261026-bachelard-axis/` (discovery).
- Retained cites: (Bachelard 1943, introduction) coat `c80ddf73`; (Bachelard 2002, 13–14) coat `747fff7c` PDF sheets 28–29; (Bachelard 2011, 2–3) coat `639298bd` PDF sheets 20–21.
- **Bibliographic correction confirmed:** vault folder `chimisso_gaston_bachelard_philosopher_of_science_and_imagination_d52050bb` is **Roch C. Smith**, *Gaston Bachelard* (SUNY, 2016). Do **not** cite as Chimisso. Chimisso appears only as a secondary discussion inside Smith’s bibliography.

## Lab selection gate (re-audited against live catalogue)

| Candidate | Status | Decision |
| --- | --- | --- |
| Personal Analogy `urn:in-practice:exercise:55588c96e3cf5dfd5bbd990f` | `needs-review`; verdict `procedure_approved` false / lacks steps | **Reject** |
| Imagining for Another Artist `urn:in-practice:exercise:10b839ef4bddaef81c8d4e7d` | `candidate`; lacks steps/ending; not Chekhov | **Reject** |
| `analogy-transfer` / `reversal-method` | Verified techniques but already on student Labs (conceptual-spaces / consider-the-negative / U2–U3) | **Reject (no-repeat)** |
| `ask-a-crab` | Public U4 Lab | **Reject (no-repeat)** |

**Outcome:** Lab incomplete for both lessons. No public datasheets forged; no invented procedures. Deck `lab_opener` states the hold; no `lab_exercise` slides.

## Images / rights

| Asset | Decision |
| --- | --- |
| Original SVGs in `docs/assets/images/lesson-figures/imagination-series/` (`imagined-body`, `gesture-quality`, `material-reverie`, `against-within`) | **Use** — course diagrams; title/desc/alt present; static (reduced-motion safe) |
| Toulouse-Lautrec / Loïe Fuller museum photo (Didier Descouens 2021) | **Do not bind** — unresolved EU term / photographic layer |
| Hokusai *Great Wave* Commons file | Inspected; metadata OK-ish but **not bound** — no autopilot assignment / slide binding completed this pass |
| Hammershøi interior (d. 1916 → EU PD-old-70 plausible) | Inspected; **not bound** — registry record incomplete |

Deck content slides use `background_kind: diagram` (Koch fallback) with honest `image_brief`s until cleared curated assets exist.

## Artefacts shipped this pass

| Artefact | Path |
| --- | --- |
| Lessons | `docs/lessons/en/master-lectures/imagination-chekhov-body/`, `…/imagination-bachelard-matter/` |
| Decks | `docs/tracks/en/uem/2627-ml/imagination-*/` + shells |
| Registry | `docs/lessons/en/master-lectures/index.md`, `docs/_data/tracks.yml` |
| References | `docs/_data/references.yml` keys `chekhov-1991`, `bachelard-1943`, `bachelard-2002`, `bachelard-2011` |

## Remaining gaps (not class-ready until closed)

1. Two approved, non-duplicative Lab datasheets + deck `lab_exercise` cards.
2. Rights-cleared curated images bound per slide (or explicit permanent diagram strategy signed off).
3. Optional: English *Air and Dreams* page pins if a paginated edition is ingested.
4. Excellence probe will report `lab_exercise_counts ≠ 2` until Labs ship — expected.

## Validation (completion pass — 2026-11-29)

| Check | Result |
| --- | --- |
| `git diff --check` | clean (exit 0) |
| `npm run validate:decks` (`--strict --rights=flag`) | 0 errors; 16 pre-existing rights warnings on other decks |
| `npm run render:decks` | both imagination decks written to `docs/_includes/decks/` |
| `node --test scripts/tests/deck-claims.test.mjs` | 7/7 pass (pairs added for both lessons) |
| `bundle exec jekyll build` | ok |
| `npm run verify:publication` | passed after removing student-surface “forge”/“vault” wording |

**Not class-ready:** Lab incomplete; curated photographic slide bindings incomplete (diagram fallback). Do not teach as fully Lab-complete Mondays until those gaps close.
