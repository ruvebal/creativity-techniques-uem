---
layout: track
title: 'Creativity Techniques — Year 3'
title_alt: 'Bachelor''s Degree in Design · Universidad Europea Creative Campus'
slug: creativity-techniques
date: 2026-09-13
author: 'Rubén Vega Balbás, PhD'
lang: en
permalink: /tracks/en/creativity-techniques/
description: 'S1 · 6 ECTS · Year 3 · 2026–27 — idea generation, selection, development, and critical judgement in design.'
---

## Pass this track

**Start here** for completion rules, studio evidence, and the official-contract summary:

**[How to Pass Creativity Techniques]({{ '/tracks/ct/how-to-pass-this-track/' | relative_url }})**

**End-of-course review:** **[Review: the main ideas]({{ '/tracks/ct/review-main-ideas/' | relative_url }})** — one slideshow through U1–U6 and the master lectures, with page-pinned references.

**Exam preparation:** **[Training exam]({{ '/exam/ct-training/' | relative_url }})** — same shape as the final (theory 3 points, three reflective essays 7 points), with study, mock-exam and review modes.

Class-ready Lab datasheets: **[Exercises]({{ '/exercises/en/' | relative_url }})**.

Dates and submission channels are published in Campus Virtual, not on this page.

## Programme frame

| Field | Value |
| --- | --- |
| Subject | Creativity Techniques (*Técnicas de Creatividad*) |
| Degree | [Bachelor's Degree in Design](https://creativecampus.universidadeuropea.com/en/degree-design-madrid/) |
| Campus | Universidad Europea Creative Campus |
| Year | **3rd year** |
| Semester | First semester (S1) |
| ECTS | 6 |
| Type | Compulsory |
| Academic year | 2026–27 *(this site follows the 2025–26 official course guide until the 2026–27 guide is published)* |
| Presencial load | **150 h** (**80 h** contact) |

{% if site.publication.publish_internal_metadata %}
<!-- curriculum-internal:
Track forge status (developers only — not student-facing):
- U1 and U2 are pilot — each forged unit ships a student lesson and an in-class Reveal deck; both links appear in the Units table and again at the lesson head (In-class deck).
- U1 is the voice anchor (lesson-scribe retrofit 2026-09-14). U2 is the first live lesson-scribe pass (Idea 1 integrated; Ideas 2–6 pending page cites).
- U4 is split into U4.1 / U4.2 pilots (2026-10-13): the legacy unit URL is a hub; both lessons share the schema-v2 U4 deck and its two-step Thinkertoys Lab chain. Labour / credit remains a course critical thread.
- Publish gate: every forged row must expose both surfaces [lesson] · [deck]; pending rows stay text-only until a deck folder exists.
Guía clone: creativity-techniques-pedagogy/cv/guides/guia-tecnicas-de-creatividad-diseno-2025-26.json
Framework: creativity-techniques-pedagogy/cv/sources/oficial-guia-framework.mdc
Sibling pattern: digital-creativity-uem/docs/tracks/en/digital-creativity-i/
Link gate: STUDENT-SLIDESHOW-FORGE.mdc §Publish gate — track + lesson links
-->
{% endif %}

## Units (official course contents)

| Unit | Title | Materials |
| --- | --- | --- |
| U1 | Introduction to creativity and its importance | [lesson]({{ '/lessons/en/creativity-techniques/u-1-introduction-creativity/' | relative_url }}) · [deck]({{ '/tracks/ct/u-1-introduction-creativity/' | relative_url }}) |
| U2 | Idea generation and selection techniques | [lesson]({{ '/lessons/en/creativity-techniques/u-2-idea-generation-selection/' | relative_url }}) · [deck]({{ '/tracks/ct/u-2-idea-generation-selection/' | relative_url }}) |
| U3 | Development techniques and solutions | [lesson]({{ '/lessons/en/creativity-techniques/u-3-development-solutions/' | relative_url }}) · [deck]({{ '/tracks/ct/u-3-development-solutions/' | relative_url }}) |
| U4 | Applying creativity techniques in the workplace | [U4.1 lesson]({{ '/lessons/en/creativity-techniques/u-4-1-generate-before-you-judge/' | relative_url }}) · [U4.2 lesson]({{ '/lessons/en/creativity-techniques/u-4-2-select-with-care/' | relative_url }}) · [unit hub]({{ '/lessons/en/creativity-techniques/u-4-workplace-application/' | relative_url }}) · [deck]({{ '/tracks/ct/u-4-workplace-application/' | relative_url }}) |
| U5 | Creativity and technology | [lesson]({{ '/lessons/en/creativity-techniques/u-5-creativity-technology/' | relative_url }}) · [deck]({{ '/tracks/ct/u-5-creativity-technology/' | relative_url }}) |
| U6 | Creativity and personal development | [U6.1 Attention]({{ '/lessons/en/master-lectures/self-creativity-attention/' | relative_url }}) · [U6.1 deck]({{ '/master-lectures/self-creativity-attention/' | relative_url }}) · [U6.2 Personal development]({{ '/lessons/en/creativity-techniques/u-6-personal-development/' | relative_url }}) · [U6.2 deck]({{ '/tracks/ct/u-6-personal-development/' | relative_url }}) · [U6.3 Depth]({{ '/lessons/en/master-lectures/self-creativity-depth/' | relative_url }}) · [U6.3 deck]({{ '/master-lectures/self-creativity-depth/' | relative_url }}) |

## Master Lectures (transversal)

Shared analysis methods — **not** units of the official course contents. Indexed from the track registry (`tracks.yml`).

{% assign ct_track = nil %}
{% for track in site.data.tracks %}
  {% if track.slug == 'creativity-techniques' %}
    {% assign ct_track = track %}
  {% endif %}
{% endfor %}

<table>
<thead>
<tr><th>ID</th><th>Master Lecture</th><th>Lesson</th><th>Slideshow</th></tr>
</thead>
<tbody>
{% for ml in ct_track.master_lectures %}
<tr>
<td><code>{{ ml.unit_id }}</code></td>
<td><strong>{{ ml.title_en | remove_first: 'Master Lecture · ' }}</strong></td>
<td>{% if ml.lesson_en %}<a href="{{ ml.lesson_en | relative_url }}">Lesson</a>{% else %}—{% endif %}</td>
<td>{% if ml.deck_en %}<a href="{{ ml.deck_en | relative_url }}">Deck</a>{% else %}—{% endif %}</td>
</tr>
{% endfor %}
</tbody>
</table>

The Master Lectures are method guides shared by units — not official CONTENIDOS rows.

## How to complete a unit

Each lesson follows a B1 / B2 / B3 package: frame the concept, define the studio artefact and definition of done, then isolate an individual problem. Submit a piece ID, process folder, final artefact, and process note; keep source files and disclose any AI assistance. Institutional dates and submission channels remain in Campus Virtual.

Open the unit from the table above, then use **In-class deck** at the lesson head for the slides used in class.

## Official contract

Binding source: the official course guide (*guía docente*) for the Bachelor's Degree in Design. Evaluation weights: **60%** knowledge tests · **40%** delivery and/or presentation of work. To pass you also need at least 5.0 in the final test and must hand in at least 50% of the course activities — see [Evaluation]({{ '/evaluation/' | relative_url }}).

## Arc

Creativity Techniques trains **method literacy** under professional constraints (briefs, deadlines, competition): ideation technique, selection judgement, and workplace transfer.
