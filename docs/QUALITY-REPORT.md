# Quality report (measured here)

Run on every page of the new site (index, gallery, peethas, series, shringar, privacy, 404) and the admin dashboard, in a simulated browser. Contrast is calculated from the exact colours, because a simulated browser cannot measure it.

## Results
| Check | Result |
|---|---|
| Accessibility scan (axe-core, WCAG rules except contrast and landmarks) | **0 violations** on all 8 pages after two fixes below |
| Colour contrast (WCAG AA needs 4.5:1 for normal text) | **All 16 colour pairs pass**, lowest 5.3:1 (small faded text); body text 13.4:1 |
| Duplicate element IDs | None on any page |
| HTML tags balanced | Yes, all pages |
| Broken local links or missing files | None |
| Keyboard | Skip-to-content link on the homepage; every control is a real button or link with a visible gold focus ring |
| Motion | All animation switches off for visitors who ask for reduced motion |
| Page weight | Homepage HTML 50 KB; each other page 4-20 KB; all 19 photo files together 969 KB (largest 103 KB). Photos load lazily except the first |

## Problems this found and fixed
1. **Duplicate ID on the homepage:** the "doors" section and its inner grid shared one ID, so the script wiped the section heading and the grid layout. Fixed, with a test that checks the heading and six cards are inside the grid.
2. **Unlabelled topic selector** on the contact form (critical for screen readers). Now has a hidden label in all three languages.

## Not measured
Real-device speed (no Lighthouse here), screen-reader listening tests, text zoom to 200%, and Bengali/Hindi font rendering on old Android phones. Please open the live site on your own phone and tell me if anything looks off.

## v1.4 additions (measured)
- **Works without scripts:** every page now has its real text in the HTML (home headline, 6 doors, tabs, FAQ, all 69 Peethas, 13 gallery photos with alt text, support QR). 8 tests read the pages with scripts switched off.
- **Language links:** `?lang=bn|hi|en` opens the chosen language; the home page title, description and locale tag change with it. I did not add hreflang tags: all three languages share one address and script, so hreflang would contradict the canonical address.
- **Deep links:** `peethas.html#p15` opens that entry; `shringar.html#9` opens that step. Each Peetha has a Copy link button.
- All accessibility (0 violations), duplicate-ID and earlier test suites pass on the pre-rendered pages.

## v1.6 additions (measured)
- **Menu drawer:** 21 tests: opens as a modal dialog, 12 entries and 4 expandable groups, the ten sections reachable, Escape closes and returns focus to the button that opened it, Tab and Shift+Tab stay inside, follows the page language, works on sub-pages and on the 404 page. An accessibility scan of the open drawer found 0 violations (one real issue was fixed: the drawer first used an element role that is not allowed).
- **Search:** finds Peethas by Devi, place or Bhairava, series items in Bengali or English, adornments, services and pages; unknown words give a calm message and a link to search the blog.
- **Not measured:** how the drawer feels on a real phone, and whether Google's translated view opens correctly for each language.
