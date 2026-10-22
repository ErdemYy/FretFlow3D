# Phase 16 — Song Rights Register

This is an engineering record, not legal advice. Publication remains territory-specific and should be reviewed by release counsel.

## Published recognizable work: Beethoven — Neşeye Övgü (Ode to Joy)

| Layer | Status | Evidence / decision |
| --- | --- | --- |
| Composition | Public domain in Türkiye, US, EU and UK | Beethoven died in 1827. Türkiye uses life + 70; the US Copyright Office identifies pre-1931 publications as public domain; EU and UK sources use life + 70. |
| Musical source | Public-domain typeset | Mutopia `2009/08/05-528` identifies the G-major 4/4 soprano melody, 100 BPM, and public-domain typeset. The source file is not bundled. |
| Arrangement / TAB | Original FretFlow work | Re-expressed as a 62-note, 16-bar, two-string beginner exercise. Only G4–D5 are used; 1 = high E and 6 = low E. |
| Recording | Not included | Playback uses existing licensed local note samples. No Beethoven performance, backing track, or source MIDI is bundled. |
| Lyrics and art | Not included | No Schiller text, album art, portrait, or third-party branding is bundled. |
| Attribution | Included | Ludwig van Beethoven is shown as composer; source and arrangement basis appear in Song Detail. |

Primary evidence:

- Mutopia: https://www.ibiblio.org/mutopia/cgibin/piece-info.cgi?id=528
- Türkiye Ministry of Culture: https://telifhaklari.ktb.gov.tr/TR-332373/telif-hakki-kac-yil-sureyle-korunur.html
- WIPO Lex, Türkiye Law No. 5846: https://www.wipo.int/wipolex/en/legislation/details/10675
- US Copyright Office: https://www.copyright.gov/what-is-copyright/
- UK IPO: https://www.gov.uk/copyright/how-long-copyright-lasts
- EU: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=COM%3A2022%3A0277%3AFIN

## Pending candidates — not published

Für Elise, Minuet in G, Greensleeves, Spanish Romance, and Amazing Grace remain excluded from `catalogItems`. Phase 16 did not complete their source-edition, authorship, territory, arrangement, and recording review. No card or Play button is shown for them.

## Modern-song infrastructure

`CatalogRights`, `RightsGrant`, `PublicationState`, `ContentType`, and internal `LicensingBacklogItem` separately represent composition, arrangement, recording, owner, reference, territories, expiry, available content, and publication state. `licensingBacklog` is internal and empty. Pending modern tracks must never enter `catalogItems`.

`getPublicationIssues` and `isPlayableCatalogItem` enforce publication. Attribution alone does not clear rights, a public-domain composition does not clear a modern arrangement, and a TAB license does not clear a recording.
