# Category Hub Experience Plan

**Status:** The owner-provided Calculator.net inventories for Financial, Fitness & Health, Math, and Other are captured in the linked category specs. Our 10-parent/18-family destination map is still provisional pending owner review and route deduplication.

## Shared page pattern

Every public category hub will use the same simple, repeatable frame:

1. Breadcrumb, one exact category H1, and a short explanation of the tasks covered.
2. A crawlable directory on the left, grouped by meaningful user task. Every tool name is a normal internal link. Functional tools open their calculator; planned tools open a title-matched `noindex,follow` placeholder at the reserved route and are labeled `Coming soon`.
3. A right rail on desktop with a reserved ad slot. Math also keeps its basic arithmetic calculator above that slot. Financial, Fitness & Health, and Other show the ad slot directly without a generic basic calculator. On narrow screens the rail stacks above the directory. Do not force horizontal scrolling.
4. Search/filter may be added when a directory is long, but it supplements server-rendered headings and links rather than hiding the category inventory from crawlers.
5. Related-category links, when useful, appear after the primary directory. The site header is the only global category navigation; do not repeat category tabs below it.

The right-rail ad slot is a layout placeholder until the ad/consent/privacy/performance gate is approved. It must not load ad code, set tracking cookies, transmit calculator inputs, or reserve a space that shifts after initial render. Keep the Math quick calculator only; do not insert a generic arithmetic tool in other category rails.

## Category map

| Top-level category / landing intent | Proposed sections in the tool directory | Right-rail content | Notes for content and SEO |
|---|---|---|---|
| **Finance** | Mortgage and Real Estate; Auto; Investment; Retirement; Tax and Salary; Other | Ad slot only | Use the owner's supplied Calculator.net section names as the current reference structure. Cover “financial calculators” and transactional task queries. Separate fixed-payment estimates from jurisdiction/date-dependent tax and benefit tools; explain assumptions, APR/rate periods, total cost, and scenario limitations. Full inventory is recorded in the [Finance category specification](finance-category-page-spec.md). |
| **Health & Fitness** | Fitness; Pregnancy; Other | Ad slot only | Use the owner's supplied Fitness/Pregnancy/Other sections as the reference structure. Separate screening/reference estimates from fitness estimates and pregnancy-date tools. Explain age/units/population assumptions, uncertainty and scope; keep health inputs local and out of analytics/ads. Full inventory is recorded in the [Health & Fitness category specification](health-fitness-category-page-spec.md). |
| **Math & Statistics** | Basic Math; Statistics; Geometry | Basic arithmetic calculator | This first category page is implemented at `/math`. Use the exact reference inventory in the [Math category page specification](math-category-page-spec.md). The three groups include 38 planned tools and one live percentage tool. |
| **Conversions & Measurement** | Length, area & volume; Mass & weight; Temperature; Speed, time & pressure; Energy & power; Data & bandwidth; Currency | Unit converter (length/temperature first) | Use explicit source units and target units, conversion direction/swap, significant digits, exact-vs-approximate factors, and timestamps for any dynamic currency rate. |
| **Dates & Time** | Age & personal dates; Date addition, subtraction & differences; Work hours & timesheets; Time zones & countdowns; Business days | Date difference or hours calculator | Distinguish calendar arithmetic from elapsed hours. State timezone, daylight-saving behavior, inclusive/exclusive endpoints, locale and holiday-data source. |
| **Home & Engineering** | Housing/Building; Electrical/Circuits; Weather & Outdoor Conditions; selected Science & Chemistry tools | Concrete/material quantity or unit-aware arithmetic tool | Show diagrams and units where dimensions matter. Mark quantities as estimates; code-, wiring-, weather-risk, and safety-dependent calculators require sources, location context and qualified review before publication. |
| **Travel & Automotive** | Trip distance, time & cost; Fuel economy & fuel cost; EV charging; Vehicle finance & ownership; Travel time zones | Fuel cost or distance/time calculator | Make fuel/vehicle units and currency region-specific. Label rated-vs-real-world assumptions and dynamic price timestamps; do not request live location unless a separately approved feature requires it. |
| **Technology** | Networking & IP; Storage, data & bandwidth; Digital media & conversion; Passwords & random generation; Encoding & developer utilities | Subnet or download-time calculator | Explain bits vs bytes and SI vs IEC units. Keep generated secrets local, use browser cryptography for passwords, bound input lengths, and safely sandbox parsers/encoders. |
| **Education & Work** | Grades, GPA & weighted scores; Study & math references; Work hours & timesheets; Pay-period estimates | Grade-needed or GPA calculator | Allow configurable institutional scales/weights. Label jurisdiction-dependent overtime/pay estimates and avoid treating a local grading system as universal. |
| **Lifestyle & Fun** | Clothing, shoe & body-size references; Cooking & recipe scaling; Household/date references; Random & entertainment tools | Recipe scaling or random number tool | Attach region/brand/source metadata to sizing tables, label estimates, and clearly identify entertainment-only results. Avoid collecting sensitive sizing or personal data. |

## Crosswalk from the reference site's Other hub

Do not add a generic “Other” parent tab solely to copy the reference site's grouping. Preserve its submitted inventory as a discovery crosswalk and place each tool in the destination category where a user would expect it:

| Reference section | Our destination category / section |
|---|---|
| Date and Time | Dates & Time → Age & personal dates; Date addition, subtraction & differences; Work hours & timesheets; Time zones & countdowns |
| Housing/Building | Home & Engineering → Construction materials; Room, area & volume |
| Various Measurements/Units | Conversions & Measurement → dimensional conversions; Home & Engineering → science/chemistry quantities where domain-specific |
| Electronics/Circuits | Home & Engineering → Electrical & circuits; Energy & utilities |
| Internet | Technology → Networking & IP; Data & bandwidth; Encoding; Passwords & random generation |
| Everyday Utility | Education & Work → Grades/GPA and time cards; Lifestyle & Fun → sizing, tipping, golf and sleep |
| Weather | Home & Engineering → Weather & Outdoor Conditions (promote to a parent tab only if search/user evidence supports it) |
| Transportation | Travel & Automotive → Fuel, mileage, vehicle performance and tire tools |
| Entertainment/Anecdotes | Lifestyle & Fun → Random & entertainment tools |

The full reference tool names and exact source URLs supplied for Finance, Fitness & Health, Math, and Other must be preserved in the corresponding category specifications/audit. A source URL does not imply that our route exists or that its formula has been independently validated.

## Page-level SEO and publication rules

Current prototype routes are `/financial-calculator.html`, `/fitness-and-health-calculator.html`, `/math`, and `/other-calculator.html`. The Financial, Fitness & Health, and Other directories are `noindex,follow` and out of the sitemap because their listed tools are not live yet. Math is the only category with a working calculator link.

- Use one self-canonical landing page for each approved parent category, with a title tag and H1 matching its human-readable category name. Descriptions explain the scope rather than listing keywords.
- Each subgroup gets a descriptive H2 and links to live tools with stable, human-readable URLs. Link text is the calculator's exact task name. Each tool has its own page-level metadata, formula, fields, bounds, examples, security contract and review status in the SEO/security register.
- Write useful introductory and subgroup copy that helps select a method. Do not duplicate the same category text across hubs or create thin directory variants by search query.
- A category directory may be reachable from the header when it has a meaningful grouped inventory, even if its calculators are not live. Until at least one reviewed calculator works in that category, keep its page `noindex,follow` and out of the XML sitemap. Planned calculator links may resolve to matching `noindex,follow` placeholder pages, which also stay out of the sitemap. Remove `noindex` only after content, tool, SEO, and release review.
- Ensure breadcrumb, header and footer paths are consistent. Sitemap entries reflect approved canonical category and tool routes only.
- Track category discovery and calculator starts/completions with privacy-safe analytics. Never pass calculator values to analytics or ad vendors.

## Delivery sequence

1. Keep Math as the working template and validate the directory/rail on desktop and mobile.
2. Reconcile the four supplied reference hubs against our 10-parent/18-family taxonomy; resolve duplicates and confirm canonical ownership of cross-listed tools.
3. Finalize each category page's exact H1/title, canonical path, subgroup names, query intent, intro copy, quick-tool candidate and cross-links.
4. Show category directories in navigation when they have the approved grouped inventory. Publish them for search only after they have distinct useful content and at least one reviewed live calculator; until then they remain `noindex` and outside the sitemap.
5. Add advertising code only after a separate consent, privacy, performance, and layout stability review.
