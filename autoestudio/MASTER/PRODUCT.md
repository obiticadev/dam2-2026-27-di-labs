# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS with no dependencies, opened via `file://` and offline (fixed in DISEÑO.md and PLAN.md).

## Users

One student of DAM2 (Desarrollo de Interfaces) who studies alone. They open the HTML pages on a **second monitor** while they program the .NET MAUI app in Visual Studio on the first one (confirmed on 2026-12-03).

## Product Purpose

A 7-day self-study master course for .NET MAUI. Each day has a `modulo.html` and a `fusion.html`, which show the screens of the app the student must build from scratch. They work like the screenshots of an exam brief, but interactive. Success means the student can rebuild every screen and behaviour in MAUI without reference code.

## Positioning

The page is a visual and behavioural target, not a tutorial. The inner window imitates the real MAUI app on Windows (default controls or simple XAML styles), so what the student sees is what they can actually build. Syllabus content is shown by default; the professional extensions appear only with a toggle and are labelled.

## Operating Context

- The page sits next to the IDE on a second screen and is checked over and over while coding.
- Every day the student switches between a day's module and its fusion, and between screens.
- The README of each day (vídeos, temario, documentación oficial) is read alongside.

## Capabilities and Constraints

- An outer frame shared by all days: day and type selector, a menu of screens, the toggle «Ver con ampliaciones» and a link to the README. The inner app window is out of the frame's design scope: it must look like MAUI on Windows.
- Interactive with dependency-free JS and fictional data held in memory.
- No solutions in code are shown.
- Inferred, not confirmed: the frame must not compete with the app window, must not waste height, must make it obvious at a glance what is syllabus and what is extension, and must let the student switch day, screen or type in one click.

## Evidence on Hand

Fictional data only (sports club: members, VIP, wellness logs). No real people or brands.

## Product Principles

1. The app window is the protagonist; the frame serves it.
2. Syllabus first; extensions are opt-in and always labelled.
3. Nothing in the window that MAUI cannot do by default or with simple XAML.
4. Offline and self-contained, without exception.
