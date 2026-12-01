# 0001. Current app artwork, six feature cards and Macaron website colors

- Status: Accepted for the selected work; other candidates remain deferred.
- Date: 2026-12-01 (Australia/Brisbane)
- Issue: https://github.com/lunakeep/lunakeep.github.io/issues/1
- Decision maker: Whitney, in the website task conversation.
- Scope: only this website repository. Do not modify the studio or the iOS app.

## Context and evidence

The original website has six English and six Traditional Chinese feature cards and an old crescent icon. Review of CycleCompanion main at `e48b6d54009b316c026c1b4e017498161a6f5634` found the newer Cycle Hub, strip gallery and approved heart-swirl artwork. Repository main is development evidence, not proof that a feature has shipped on the App Store.

Sources (private app repository; access may be required):

- Cycle Hub and composite chart: https://github.com/ios-ci-apps/CycleCompanion/pull/461 and ADR 0190.
- Vertical LH gallery: https://github.com/ios-ci-apps/CycleCompanion/pull/456 and ADR 0189.
- Approved Solo Twin Heart-Swirl icon: https://github.com/ios-ci-apps/CycleCompanion/pull/468 and ADR 0192.
- Current colors: `docs/design-system.md`, Macaron Palette 1, and ADR 0183 in the app repository at the reviewed main SHA.
- The checked live website matched website commit `4622b73ec5fc7c076344ef5186b974b9d274604a` during the review.

## Marketing observations retained for future planning

Keep the original candidate numbers so later choices can refer to this record. A deferred candidate is not approval to implement it.

| ID | Candidate | Website gap and disposition |
| --- | --- | --- |
| 1 | 3/6/12-month cycle trends, cycle/period/luteal lengths and regularity | Missing. Deferred. Avoid diagnostic claims; data sufficiency matters. |
| 2 | Compare phases across cycles aligned by Day 1 or observed ovulation | Missing. Deferred; may be part of candidate 1. |
| 3 | One interactive chart for temperature, LH results, period and optional intimacy | Old temperature card understates this. Accepted: rewrite that card, not a seventh feature. |
| 4 | Vertical T/C-aligned strip photos, tap to enlarge and cycle browsing | Existing LH card mentions only capture and timeline. Accepted: merge into that card. |
| 5 | Explainable estimates, source/confidence and flagged disturbed nights | Understated. Deferred. No medical confirmation or accuracy promises. |
| 6 | Selectable PDF sections and temperature-chart range | PDF is already mentioned, but incompletely. Deferred. |
| 7 | Siri, Shortcuts, Action Button and past-day logging | Missing. Deferred. Device and setup requirements apply. |
| 8 | Customizable reminders with discreet lock-screen wording | Only local scheduling is mentioned in privacy copy. Deferred. |
| 9 | 14 symptom categories saved to Apple Health | Not promoted on the homepage. Deferred. Symptoms are not prediction inputs. |
| 10 | App Lock with device authentication and selectable grace period | Mentioned in privacy copy but not a homepage selling point. Deferred. |
| 11 | Replace obsolete crescent artwork with approved heart-swirl icon | Accepted, including favicon and touch icon. Keep the icon clear in both appearances. |
| 12 | Show the current app rather than text alone | Accepted: real bilingual Light/Dark captures illustrating the two selected feature cards. |
| 13 | Clarify privacy wording about device storage, chosen encrypted backups and Health sync | Review candidate. Deferred; no silent privacy-policy change in this issue. |
| 14 | Qualify Health write-back as records supported by Apple Health | Review candidate. Deferred. Photos, notes and settings are not all Health records. |
| 15 | Check whether Coming soon should become an App Store badge | Unconfirmed launch state. Deferred until actual store availability is verified. |

Pregnancy tools remain disabled in production and must not be advertised. Do not convert cycle estimates, LH ratios or temperature shifts into medical claims, claims to confirm ovulation, or promises of pregnancy outcomes. Preserve general cycle-understanding positioning and the non-contraception notice.

## Decision

1. Keep exactly six cards per language. Replace only the existing temperature/chart and LH descriptions in English and Traditional Chinese; retain the other four cards.
2. The chart copy explains a unified, interactive view while retaining the cover-line and published 3-over-6 temperature-shift explanation. Do not imply wrist and basal sources are mixed for an assessment.
3. The LH copy adds vertical comparison, enlargement and cycle browsing. T/C ratios are visual references; only logged LH results inform estimates. Preserve local photo storage and explain optional encrypted backups without absolute never-upload wording.
4. Use the approved original `AppIcon-Default.png` for the hero, favicon and touch icon. Preserve its full composition, colors and proportions. No filters, crop, lower opacity or decorative overlays. Keep the hero icon at 132 CSS pixels and separate its dark silhouette from the dark canvas with an outer edge and shadow.
5. Show two app previews per language, matching the selected chart and LH stories. Use native `<picture>` appearance selection, full uncropped captures, localized alt text/captions, intrinsic dimensions and lazy loading. Example-data captions must remain visible.
6. Use the current app's **Macaron Palette 1 (Berry / Apricot / Lavender Milk)** rather than inventing a website palette or exposing the deferred alternate themes:

| Website role | Light | Dark |
| --- | --- | --- |
| Canvas top / bottom | `#FCF8F5` / `#FCF8F5` | `#37294E` / `#1B1526` |
| Card | `#FFFFFF` | `#2B2438` |
| Text | `#2A2024` | `#FAF5F8` |
| Secondary text | `#66585E` | `#CFC6DC` |
| Link / brand rose ink | `#A13452` | `#FF9AB6` |
| Subtle surface | `#F4ECEF` | `#382F48` |
| Card border | `#825A68` at 12% | `#F4E8FF` at 12% |

The dark canvas is a velvet-dusk gradient. Use the ink tokens for text links, not graphic-only colors. Verify icon legibility, responsive layout, and normal text contrast on both canvas endpoints and cards. Support increased-contrast borders.

## Screenshot provenance and limits

The website assets are copied byte-for-byte from simulator screenshot tags in the app repository, not generated promotional mockups. These captures use the app's `UITEST_FAKE_HEALTH=1` and seeded sample-cycle fixture path (including fixture strip images), not personal Health records. They represent the corresponding merged UI changes and were not freshly captured on the reviewed main SHA:

- `assets/screenshots/cycle-{en,zh-Hant}-{light,dark}.png`: tag `shots-455`, `01-single-top` captures, run `46515091097`, source head `11aa2b910e79d4739564b9d8fb9338a9ec2e9ee5`.
- `assets/screenshots/lh-{en,zh-Hant}-{light,dark}.png`: tag `shots-454`, `02-strip-gallery` captures.

Original screenshots may contain in-app terminology that is not appropriate as a marketing claim. Captions describe the screen and example data without repeating those claims. Refresh captures when those screens materially change; record source refs and check both languages and appearances.

## Alternatives and consequences

- Adding one card per new function was rejected: the user chose to retain six items.
- Adding all discovered marketing opportunities now was rejected: record them and wait for explicit selection.
- A full website redesign or changing the remaining copy is outside this issue. Palette tokens apply to shared website styles, including policy/support page presentation, without changing their text.
- Original screenshot and icon files are larger than optimized derivatives. This change preserves exact source artwork and captures; screenshots load lazily and the browser selects only the matching appearance. Future asset optimization must preserve legibility and record provenance.
- This ADR is the reference for future marketing changes. Record new user decisions in a subsequent ADR rather than treating deferred candidates as accepted scope.
