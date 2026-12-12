# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JavaScript, no CMS, no build step on the server (user: "statische Website"). Pages are plain `.html` files in the project root; shared styles in `assets/css/style.css`, editable settings in `assets/js/config.js`.

## Users

Two audiences with equal weight on the start page (confirmed):

1. **Gemeindemitglieder / Muslime in Hildesheim**: open the site on a phone to check today's prayer times, the Friday prayer time, and announcements (Ramadan, Bayram, events).
2. **Nachbarn, Schulen, Presse, Interessierte**: want to get to know the community, request a mosque tour, find a contact person, and build trust.

## Product Purpose

Official website of the Ayasofya Moschee Hildesheim (Islamischer Verein Hildesheim u. Umgebung e.V.). Today the mosque is only findable through incomplete third-party listings. Success: prayer times and Friday prayer are found within seconds; guests feel welcome and know how to visit or get in touch.

## Positioning

The oldest mosque congregation in Hildesheim (prayer rooms in Leunisstraße 31 since the 1970s), a multicultural congregation whose imam gives the Friday sermon in German, Turkish and Arabic, actively part of the Nordstadt (Abrahams Runder Tisch, neighbourhood partnership with the Martin-Luther-Kirchengemeinde, prevention work with Radius). Planned move into the former Tanzpalast, Senkingstraße.

## Operating Context

- Prayer times come live from the IGMG prayer-times endpoint (`https://www.igmg.org/wp-json/igmg-gebetszeiten/v1/month?city=20098`, Hildesheim), fetched by client-side JavaScript. No local calculation, no calculation disclaimer.
- Announcements and Friday prayer times are maintained by non-technical volunteers in `assets/js/config.js`.
- Tag der offenen Moschee every 3 October.

## Capabilities and Constraints

- Pages: Start, Über uns, Angebote (incl. Führungsanfrage), Dialog, Neues Zuhause (incl. Spenden), Kontakt, Impressum, Datenschutz.
- DSGVO: no cookies, no tracking, no external fonts, no embedded maps. The IGMG request is the only third-party request and must be named in the Datenschutzerklärung.
- Forms are mailto-only (no server).
- Unconfirmed facts are wrapped in `<mark class="todo">` and must stay visibly yellow until the user has spoken with the mosque board. The top "Entwurf" banner is removed (user request).
- Undecided: final domain and e-mail addresses, board names, Friday prayer times, course times, bank details, logo.

## Brand Commitments

- Name "Ayasofya Moschee" (with y). No official logo provided yet; current mark is a placeholder.
- Trilingual reality (Deutsch, Türkçe, العربية) is part of the identity.
- User explicitly rejects a look that reads as AI-generated.

## Evidence on Hand

- No photos yet. The congregation will commission its own photos; the design must reserve real space for them (prayer hall, exterior, events) instead of decorative fillers. Do not use stock photos of other mosques as if they were this one.
- Press facts (2023 imam, 2024 Senkingstraße contracts, TOM 2026) from Hildesheimer Allgemeine / Radio Tonkuhle reports, all still to be confirmed.

## Product Principles

1. Prayer times first, always correct, never guessed.
2. Open door: every page gives a guest a concrete next step (visit, tour, contact).
3. Honest and specific: real facts, real photos, no filler claims.
4. Maintainable by volunteers.

## Accessibility & Inclusion

German primary language with Turkish and Arabic snippets (correct `lang`/`dir`). Many visitors on phones; older members need large, legible prayer times.
