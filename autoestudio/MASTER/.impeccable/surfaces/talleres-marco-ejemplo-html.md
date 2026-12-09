---
version: 1
slug: "talleres-marco-ejemplo-html"
primary_target: "talleres/_marco/ejemplo.html"
related_targets: ["talleres/_marco/marco.css","talleres/_marco/marco.js"]
---

# Surface: marco común de los HTML del MASTER

Scope: outer frame only (day strip, A/B module/fusion switch, screen rail, extensions toggle, README link). The inner `.app-ventana` imitates .NET MAUI on Windows and is NOT part of this world. Mode: Operate. Code-led (no image generation).

Audience/task: one student, second monitor next to Visual Studio; switch day/screen/side in one click; see at a glance what is syllabus vs extension.

## Direction contract

FORM: seed:13428ff3d8939703 — assigned grounded candidate 7, «coach's microcycle board».
THESIS: The frame is a coach's weekly microcycle sheet: seven sessions, each colour-coded, each with its exact load. It refuses the docs-site default (logo top bar + grey sidebar + cards).
OWN-WORLD: Muted graphite ink (#1d2125) on cool chalk ground (#eef0ee), 1px hairlines (#c8ccc9), zero radius, system UI stack, dense 13px UI, tabular numerals. Seven session colours (one per day) used as solid fills only on the active day cell, the A/B side marker and extension marks.
STORY: The student sees which session they are in, its load split, which side (A module / B fusion) and which screen, then looks only at the app window.
FIRST VIEWPORT: 64px-tall strip: seven day cells (number, short name, load bar 40/65/15 proportional, the selected one filled with its session colour); right: A|B segmented switch, «Ver con ampliaciones» switch, README link. Left: 168px screen rail (numbered keys). Centre: the app window on a neutral field.
SIGNATURE: Load bars whose length is exact duration (video / build / check minutes), drawn as three adjacent segments in the session colour at three strengths.
RAISES: from labanotation — length = exact duration (load bars). From cassette j-card — two hard halves A/B with a one-click flip; sides never mixed. From reference-setting — states as marks: active = filled, focus = 2px outline in ink, unavailable day = struck/hatched, never just greyed.
RISK: Day colours could compete with the MAUI window; kept to small solid areas, the app field stays neutral.
