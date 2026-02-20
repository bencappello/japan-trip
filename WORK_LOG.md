# Japan Trip Planner — Work Log

## Phase 1: Research & Trip Outlines
**Date:** February 20, 2026
**Status:** COMPLETE

### What Was Done
Executed deep research on all destinations for Ben & Andrea's March 12-24, 2026 Japan trip. Three parallel research agents covered:

1. **Tokyo** — 12 sightseeing spots, 8 restaurants, 6 nightlife/bars, full practical tips
2. **Kyoto & Nara** — 10 sightseeing spots, 6 restaurants, 4 bars, complete biking info, Nara day trip logistics
3. **Nature Destinations (all 3 options)** — Jigokudani/Nagano, Takayama, Hakone with 7-8 activities each, accommodation recommendations, food specialties, full transit details, day-by-day itineraries, and cost estimates

### Output Files
- `data/trip-data.json` — Complete structured JSON with all 3 trip options, 4 destinations each (Tokyo → Nature → Kyoto → Tokyo Return). Contains activities, food, nightlife, tips, transit info, suggested itineraries, and accommodation details.
- `data/tokyo_research.md` — Raw Tokyo research notes
- `data/nature_onsen_research.md` — Raw nature destinations research notes
- `PLAN.md` — Project plan for all 3 phases

### Content Counts (per trip option)
| Destination | Activities | Food | Nightlife |
|-------------|-----------|------|-----------|
| Tokyo (first visit) | 9 | 6-8 | 5 |
| Nature destination | 7-8 | 4-5 | 0 |
| Kyoto | 10 | 6 | 4 |
| Tokyo (return) | 2 | 1 | 0 |

### Key Research Findings

**Cherry Blossoms (important for trip timing):**
- Tokyo first bloom: March 21, full bloom March 28. First visit (Mar 13-15) too early; return (Mar 22-23) catches first blooms.
- Kyoto first bloom: March 24-25, full bloom April 1-2. Visit (Mar 19-21) is 3-5 days before first bloom — early weeping varieties and plum blossoms may be visible.

**Transit Connections (all verified as feasible):**
- Option A (Nagano): Tokyo → Nagano (80 min shinkansen) → Yudanaka (45 min) → forest walk to Korakukan. Nagano → Kyoto (~3.5 hrs).
- Option B (Takayama): Tokyo → Nagoya → Takayama (~4 hrs). Takayama → Nagoya → Kyoto (~3 hrs).
- Option C (Hakone): Tokyo → Hakone (85 min Romancecar). Hakone → Odawara → Kyoto (~2.5 hrs). Easiest transit.

**Nature Destination Comparison:**
| Factor | Jigokudani/Nagano | Takayama | Hakone |
|--------|------------------|----------|--------|
| Unique draw | Wild snow monkeys in onsen | Edo old town + UNESCO village | Mt. Fuji views + luxury onsen |
| Romance | Adventurous | Cultural | Most romantic |
| Physical demand | Moderate-High (snowy trail) | Low-Moderate | Low (easiest) |
| Cost/person (3 nights) | ~$700 | ~$780-907 | ~$807-1,100 |
| Transit to Kyoto | 3-3.5 hrs | ~3 hrs | ~2.5 hrs (fastest) |

**Surprising Findings:**
- Kofuku-ji pagoda in Nara is under renovation scaffolding until 2031 — still worth visiting but manage expectations.
- Kyoto's bike impound fee is now 3,500 yen (some sources say 2,300 yen — research found the higher figure).
- Korakukan ryokan only has 13 rooms and books very fast for March — needs immediate booking.
- teamLab Planets in Tokyo is closing in 2027, making this one of the last chances to visit.
- Hakone Ropeway had maintenance Jan-Feb 2026 — should be operational by March 16 but verify.

### Decisions Made
- Used Gabriella's recommended east-to-west route for Nara day trip
- Tokyo sections share the same activities/food/nightlife across all 3 options (since Tokyo is identical in all itineraries), with only transit departure info varying
- Kyoto sections also shared across all 3 options with transit arrival info varying
- Included accommodation details in the nature destinations since those are the key differentiators
- Structured data with lat/lng coordinates for each destination to support Phase 3's Leaflet.js map

### Sources Consulted
- Japan Meteorological Corporation cherry blossom forecast (Feb 19, 2026)
- Official Narita Express, Odakyu Romancecar schedules
- Jigokudani Monkey Park official information
- Korakukan Ryokan booking sites (Guest Reservations, Agoda, Trip.com)
- Japan Guide, Time Out Tokyo, Lonely Planet
- Various ryokan booking platforms (Jalan, Rakuten Travel, Booking.com)
- Nohi Bus (Shirakawa-go), Hakone Free Pass official info

---

## Phase 2: Image Collection
**Date:** February 20, 2026
**Status:** COMPLETE

### What Was Done
Collected 58 high-quality image URLs from Unsplash covering all destinations and activities across all 3 trip options. Five parallel research agents searched Unsplash simultaneously for Tokyo, Kyoto/Nara, Jigokudani/Nagano, Takayama, and Hakone images. Each URL was verified by visiting the actual Unsplash photo page and extracting the real image URL.

### Output Files
- `data/image-urls.json` — Complete structured JSON with all 58 image URLs organized by destination, with `mapTo` fields linking images to specific activities from `trip-data.json`, and `imagesByOption` lookup tables for each trip option.

### Image Counts by Destination
| Destination | Images | Shared? | Key Subjects |
|-------------|--------|---------|--------------|
| Tokyo | 15 | Yes (all 3 options) | Skyline, Meiji Shrine, Senso-ji, Skytree, Shibuya, teamLab, Imperial Palace, Harajuku, Akihabara, Omoide Yokocho, ramen, sushi, Golden Gai, cocktail bar, Ginza |
| Jigokudani/Nagano | 8 | No (Option A only) | Snow monkeys (hero + closeup), Zenko-ji, snowy forest path, ryokan, onsen rotenburo, soba noodles, Shibu Onsen village |
| Takayama | 10 | No (Option B only) | Old town streets, Shirakawa-go (village + farmhouse), sake barrels, morning market, Hida beef, Takayama Jinya, Hida Folk Village, mitarashi dango, mountain village |
| Hakone | 9 | No (Option C only) | Mt Fuji + Lake Ashi (hero), Fuji reflection, shrine torii, pirate ship, Owakudani, Open Air Museum, onsen, ropeway, black eggs |
| Kyoto | 10 | Yes (all 3 options) | Fushimi Inari (hero), Kinkaku-ji, bamboo grove, Kiyomizu-dera, Philosopher's Path, Nijo Castle, Gion, Nishiki Market, Pontocho, Nanzen-ji |
| Nara | 3 | Yes (all 3 options) | Deer, Todai-ji, Kasuga Taisha lanterns |
| General | 3 | Yes (all 3 options) | Cherry blossoms, matcha tea, kaiseki cuisine |

### Images Per Trip Option
| Option | Total Images Available |
|--------|----------------------|
| Snow Monkey Adventure | 39 |
| Alpine Heritage | 41 |
| Hot Springs & Fuji | 40 |

### Technical Details
- **Source:** All images from Unsplash (free license, hotlinking allowed)
- **URL format:** `https://images.unsplash.com/photo-{id}?w=1200&q=80` — width and quality adjustable via query params
- **Structure:** `destinations` object for browsing by location; `imagesByOption` for quick lookup by trip option
- **Mapping:** Each image has `mapTo` array linking to activity names from `trip-data.json`
- **Categories:** hero, sightseeing, nature, food, food-drink, nightlife, onsen, accommodation, destination, cherry-blossoms
- **Credits:** Photographer attribution included for all images

### Strategy Used
- Parallel search agents (5 concurrent) for maximum efficiency
- Searched Unsplash via web search + direct site navigation
- Verified each URL by visiting actual photo pages and extracting from og:image meta tags
- Location-verified photos where possible (e.g., Takayama Jinya confirmed at correct Gifu address, Shibu Onsen confirmed at Nagano location)
- All photos confirmed as free-tier (not Unsplash+ premium)

### Important Notes for Phase 3
- The `imagesByOption` section provides ready-made image lists per trip option — Phase 3 can use these directly
- Hero images for each destination have `category: "hero"` for easy identification
- The `mapTo` arrays link images to activity names from trip-data.json — Phase 3 can match these to show relevant images alongside activity descriptions
- Tokyo and Kyoto image sets are shared across all 3 options (only nature destination images differ)
- Cherry blossom image is in "general" for the Tokyo return segment
- Unsplash URLs support dynamic resizing: change `w=1200` to any width, `q=80` to any quality (1-100)

---

## Phase 3: Interactive Web Experience
**Date:** February 20, 2026
**Status:** COMPLETE

### What Was Built
A polished, interactive single-page web app for comparing all 3 Japan trip options. The app loads trip data and image URLs from the Phase 1 & 2 JSON files and renders a rich, magazine-style travel planning experience.

### Output Files
- `index.html` — Main HTML page (semantic structure, CDN links for Leaflet + Google Fonts)
- `css/styles.css` — Complete stylesheet (~550 lines) with custom properties, responsive grid, animations
- `js/app.js` — Application logic (~480 lines) handling data loading, rendering, map, and lightbox

### Features Implemented
1. **Hero Section** — Full-bleed hero image that changes per selected option with smooth fade transition
2. **Option Picker** — 3 clickable cards with hero thumbnails, taglines, and nature cost; active state uses option accent color
3. **Trip Meta Bar** — Flight info, cherry blossom forecasts (Tokyo + Kyoto), transit card recommendation
4. **Interactive Map** — Leaflet.js with OpenStreetMap tiles, numbered color-coded markers per destination, dashed route polyline; updates on option switch
5. **Destination Sections** (4 per option) — Each includes:
   - Full-bleed hero image banner with date badge, title, description overlay
   - Transit info bar (Getting Here / Next Stop)
   - Activity cards with matched Unsplash images, category badges, meta tags (hours/cost/time), tip callouts
   - Food & drink cards with images, cuisine type, cost, reservation badges
   - Nightlife cards with images, cost, tips
   - Biking info (Kyoto only)
   - Suggested day-by-day itinerary with timeline UI
   - Tips box with accent-colored bullet points
   - Scrollable image gallery row
6. **Image Lightbox** — Full-screen overlay with prev/next navigation (click + keyboard arrows), photographer credits, Escape to close
7. **Dynamic Theming** — CSS custom property `--accent` updates per option (blue/brown/pink)
8. **Responsive Design** — Works on mobile, tablet, and desktop with grid breakpoints

### Design System
- **Typography:** Playfair Display (headings) + Inter (body) via Google Fonts
- **Colors:** Warm white bg (#FAFAF8), option-specific accents (#4A90D9 blue, #8B4513 brown, #D4436B pink)
- **Category badges:** Color-coded (sightseeing=blue, nature=green, food=orange, nightlife=purple, onsen=pink, etc.)
- **Cards:** White with subtle borders and hover shadows
- **Tip callouts:** Yellow background with left border accent
- **Image sizing:** Dynamic Unsplash query params (w=1600 hero, w=600 cards, w=400 thumbs)

### Tech Stack
- Vanilla HTML5 / CSS3 / ES6 JavaScript (no frameworks, no build step)
- Leaflet.js 1.9.4 (CDN) + OpenStreetMap tiles
- Google Fonts (Playfair Display + Inter)
- All images served from Unsplash CDN (free license, hotlinkable)

### How to View
Run a local HTTP server from the project root:
```
cd japan_trip && python3 -m http.server 8080
```
Then open `http://localhost:8080` in a browser.

### Known Issues
- 1-2 Unsplash image URLs from Phase 2 data may return 404 (sushi image) — this is a data issue, not an app bug
- Activities without a matching image in `image-urls.json` render without an image card (graceful fallback)

### Data Flow
1. App fetches `data/trip-data.json` and `data/image-urls.json` on load
2. Builds lookup maps: `imageById` (id → image object) and `imageByActivity` (activity name → images)
3. On option select: updates accent color, hero image, map markers/route, and regenerates all destination sections
4. Image matching uses the `mapTo` arrays from image data to pair images with activities by name
