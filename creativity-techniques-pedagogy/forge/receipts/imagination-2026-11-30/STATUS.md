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
| Personal Analogy `urn:in-practice:exercise:55588c96e3cf5dfd5bbd990f` | `needs-review`; verdict `procedure_approved` false / lacks steps | **Promote as pilot adaptation only** — public datasheet forged at `/exercises/en/personal-analogy-problem-solving/` with the source quote retained privately and an explicit classroom boundary |
| Imagining for Another Artist `urn:in-practice:exercise:10b839ef4bddaef81c8d4e7d` | `candidate`; lacks steps/ending; not Chekhov | **Promote as pilot adaptation only** — public datasheet forged at `/exercises/en/imagining-for-another-artist/`; framed as a course analogy, not a Chekhov source procedure |
| `analogy-transfer` / `reversal-method` | Verified techniques but already on student Labs (conceptual-spaces / consider-the-negative / U2–U3) | **Reject (no-repeat)** |
| `ask-a-crab` | Public U4 Lab | **Reject (no-repeat)** |

**Outcome:** The live catalogue still does not offer two fully approved, non-duplicative procedures for this pair, but the professor requested two **pilot** datasheets rather than leaving both Labs empty. Those routes are now public, explicitly marked `status: pilot`, and framed as classroom adaptations rather than validated canonical procedures:

- `/exercises/en/imagining-for-another-artist/`
- `/exercises/en/personal-analogy-problem-solving/`

Deck `lab_opener` copy now points to the pilot route for each lesson. No claim is made that the catalogue ratification step is closed.

## Images / rights

| Asset | Decision |
| --- | --- |
| Existing accepted deck-media assets already registered in `autopilot-assets.json` and reused here (Michelangelo `Studies for the Libyan Sibyl`; Leonardo study sheets; Loïe Fuller engraving; Hokusai *Manga* page; Crazy Quilt; Chardin *House of Cards*; Gaudí hanging model; chair study sheets; public-domain workshop photo) | **Use** — rights-cleared local deck-media bindings now applied to both imagination decks and to inline lesson figures |
| Original SVGs in `docs/assets/images/lesson-figures/imagination-series/` (`imagined-body`, `gesture-quality`, `material-reverie`, `against-within`) | Retained privately as original fallback graphics; **not** the primary student-facing imagery after the visual revision |
| Toulouse-Lautrec / Loïe Fuller museum photo (Didier Descouens 2021) | **Do not bind** — unresolved EU term / photographic layer |
| Hokusai *Great Wave* Commons file | **Bound** to `ML-IM-BA.masterclass-1` after rights registration and local deck-media hydration |
| Hammershøi interior (d. 1916 → EU PD-old-70 plausible) | **Bound** to `ML-IM-BA.masterclass-4` after rights registration and local deck-media hydration |

Deck content slides now use curated local deck-media bindings for the cover, analysis model, and the six masterclass ideas in both lessons; structural slides remain geometrical.

## Artefacts shipped this pass

| Artefact | Path |
| --- | --- |
| Lessons | `docs/lessons/en/master-lectures/imagination-chekhov-body/`, `…/imagination-bachelard-matter/` |
| Decks | `docs/tracks/en/uem/2627-ml/imagination-*/` + shells |
| Registry | `docs/lessons/en/master-lectures/index.md`, `docs/_data/tracks.yml` |
| References | `docs/_data/references.yml` keys `chekhov-1991`, `bachelard-1943`, `bachelard-2002`, `bachelard-2011` |

## Remaining gaps (not class-ready until closed)

1. The two new Lab routes are **pilot** datasheets, not fully ratified catalogue procedures; deck `lab_exercise` cards are still minimal / provisional rather than a final two-card closure pattern.
2. Optional: English *Air and Dreams* page pins if a paginated edition is ingested.
3. Optional future image upgrade: add newly registered Hammershøi / Great Wave assets if they are fully cleared and materially improve the lesson.
4. Excellence probe will report `lab_exercise_counts ≠ 2` until Labs ship — expected.

## Validation (completion pass — 2026-11-29)

| Check | Result |
| --- | --- |
| `git diff --check` | clean (exit 0) |
| `npm run validate:decks` (`--strict --rights=flag`) | 0 errors; 16 pre-existing rights warnings on other decks |
| `npm run render:decks` | both imagination decks written to `docs/_includes/decks/` |
| `node --test scripts/tests/lesson-figures.test.mjs` | pass; lesson figure registry and deck captions in sync |
| `node --test scripts/tests/deck-claims.test.mjs` | 7/7 pass (pairs added for both lessons) |
| `bundle exec jekyll build` | ok |
| `npm run verify:publication` | passed after removing student-surface “forge”/“vault” wording |

**Provisional, not final-closure class-ready:** the imagery is now bound and publication-safe, and two pilot Lab routes exist, but the pair still carries a real status limit: the exercises are adaptations promoted for teaching use, not yet fully ratified catalogue procedures.

## Source-passages addendum (2026-11-29 evening)

Published deep-reading endpoints with full semantic passages for the six masterclass ideas in each lesson:

- `/lessons/en/master-lectures/imagination-chekhov-body/passages/`
- `/lessons/en/master-lectures/imagination-bachelard-matter/passages/`

Extraction used `semantic-quote` against Ahmes coats `ca10635e`, `747fff7c`, `639298bd`, `c80ddf73`, then printed-page verification. Deck one-liners remain classroom cues; the addenda restore complete argumentative units. Linked from parent lessons and the master-lectures index.

### Stable quote IDs + teaching deep links

Each extended quote now carries a stable figure `id` (and a Quote-ID index table on the passages page). Lesson “Full passage →” links target those anchors (fragment **outside** `relative_url`). Deck `citation.passage_href` + `quote_id` wire cover/masterclass slides: the short quote and a **Full passage** cite link jump to the addendum; Chicago `href` stays on the bibliography. Renderer: `scripts/lib/deck-render.mjs` (`passage_href`).

### Figcaption hygiene + author/book intros (2026-11-30 morning)

Fixed leaked `</figcaption></figure>` from jammed `<br>Quote ID…</figcaption>` lines. Captions are one clean attribution line. Both passages pages now open with a short author intro and book intro; the French *Air and Dreams* opening keeps a full classroom English translation beside the source. Forge law: `STUDENT-SLIDESHOW-FORGE.mdc` §4c; studio skills: `media-embed-forger` §1b, `master-lecture-forger` Step 6b.
