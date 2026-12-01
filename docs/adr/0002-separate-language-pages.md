# 0002. Separate English and Traditional Chinese pages

- Status: Accepted
- Date: 2026-12-01 (Australia/Brisbane)
- Decision maker: Whitney, in the website task conversation
- Issue: https://github.com/lunakeep/lunakeep.github.io/issues/2
- Amends ADR 0001: six feature cards remain per language, now on separate pages.

## Context

The original pages showed English followed by Traditional Chinese. Whitney requested independent language pages, English as the default, automatic Traditional Chinese detection, and a manual language selector. The site is static GitHub Pages; there is no request-time server language negotiation.

## Decision

| Page | English | Traditional Chinese |
| --- | --- | --- |
| Home | `/` | `/zh/` |
| Privacy | `/privacy/` | `/zh/privacy/` |
| Support | `/support/` | `/zh/support/` |

Keep each page as complete static HTML, with localized content, navigation, metadata and screenshots. Do not change the policy's meaning or effective date while moving its translations. Shared images and styles stay under the same site's root. No changes to the studio or app repositories.

A small blocking head script runs before body content to choose an entry language without showing two languages or flashing the wrong body. The order is:

1. A supported `?lang=en` or `?lang=zh-Hant` URL explicitly selects that language and stores it as `lunakeep-language` in localStorage when possible. Switching languages stays on the equivalent page and preserves other query parameters and anchors. The URL parameter takes priority over stored or browser preferences.
2. A legacy `#zh` link selects the equivalent Chinese route, then removes that obsolete fragment. Explicit `?lang=en` takes precedence over `#zh`.
3. A direct `/zh/` route remains Chinese regardless of browser or saved English preferences. A shared Chinese link must not bounce back to English.
4. English entry routes use a saved valid manual choice, otherwise negotiate `navigator.languages` in order. English selects English; `zh-Hant` or Chinese with TW/HK/MO region selects Traditional Chinese. Explicit `zh-Hans`, generic `zh`, and unsupported Chinese regions default to English. Skip other unsupported languages, defaulting to English if none is recognized. No location/IP inference or server requests are used.

Auto-detection does not save a preference. A later browser-language change can take effect until a user manually chooses a language. Invalid stored/query values are ignored.

When browser storage is unavailable, the explicit URL choice still works and is carried into same-language navigation. The selection cannot be remembered across a new visit without a parameter if storage is blocked. Without JavaScript, English entry URLs show English and `/zh/` URLs show Chinese; real language links work normally. Legacy fragments and automatic detection require JavaScript.

Each page has a canonical URL without language parameters and reciprocal `hreflang=en`, `hreflang=zh-Hant`, and English `x-default` alternates. Explicit English URLs can be shared with `?lang=en` to suppress automatic Chinese detection. Language-specific routes always return static HTTP 200 content; browser negotiation is a client-side replacement, not an HTTP redirect.

## Verification

Cover browser-language variants and preference ordering, direct Chinese links, manual override, remembered reload/navigation, blocked storage, no-JavaScript content and selectors, legacy fragments, preserved query strings, and no redirect loops. Check content preservation, six cards per homepage, matching screenshot language/appearance, asset links, metadata, and responsive views in both appearances.

## Alternatives and consequences

- Keeping both languages on one page was rejected by the user.
- Hiding translated sections with CSS would still ship duplicated page content and would not provide independent language URLs.
- Detection uses the browser's exposed preferred languages. A phone's system language can differ from its browser/per-site language setting; the manual selector is the definitive override.
- The two static translations must be maintained together. Future marketing changes should update the corresponding English and Chinese pages and honor ADR 0001's deferred scope.
