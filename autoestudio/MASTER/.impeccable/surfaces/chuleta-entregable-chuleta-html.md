---
version: 1
slug: "chuleta-entregable-chuleta-html"
primary_target: "Chuleta entregable/CHULETA.html"
related_targets: []
---

# Chuleta de .NET MAUI

Scope: `Chuleta entregable/CHULETA.html`, single offline file opened by double click on Windows. Mode: Read.

Audience and job: one DAM2 student with Visual Studio on one half of the same monitor and the chuleta on the other half (about 960 px wide), sometimes hidden. They look up a pattern (XAML, C#, Shell, estilos, CollectionView), copy code and go back to the IDE. The search box is what they value most.

Constraints: keep all technical content, the Día 1 appendix, the section anchors and useful cross-links; no duplicate index in the body and no «Volver al índice» links. Light theme by default with a remembered dark toggle. No network. Must keep growing with more blocks and talleres without changes to the navigation.

## Direction contract

THESIS: The chuleta is a thumb-indexed reference book. Each block is a coloured thumb tab cut into the right edge, and the open tab unfolds its entries and the search. It refuses the docs-site default of a grey left sidebar with a blue link list.

OWN-WORLD: White dictionary paper and near-black ink. Each block has one tab colour, used for its tab, its block title and its table rules. Headings use a condensed grotesque, Archivo at narrow width, self-hosted; body text uses the system reading face and code uses Cascadia Mono or Consolas. Two-weight rules, dotted leaders between entries, and numbered entries (2.3) as in a dictionary. Notes are set as ruled entries: key, error, check and practice, each with a drawn icon and label.

STORY: The reader always knows the block and entry from the running head, finds anything with «Buscar voz» across all blocks, and can switch the index to «Todo», the standard full tree, for a global view.

FIRST VIEWPORT: At 960 px: a running head across the reading column (block — entry); the reading column of about 66ch; a 270 px index panel with the search on top and a «Por bloque | Todo» switch; the thumb-tab strip on the right edge. Below 760 px, the tabs become a horizontal strip and the panel becomes a fold-down sheet.

FORM: Diccionario con uñeros, my top-ranked grounded candidate (1 of 7), chosen by the user and fused with the category-standard docs index as the «Todo» view. seed:48e55bb7ff1251df

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
