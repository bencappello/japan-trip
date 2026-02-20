# Japan Trip Planner — Multi-Phase Project Plan

## Context
Ben and Andrea are traveling to Japan March 12-24, 2026 (LAX → Tokyo Narita, arriving 4:40 PM March 13). Loose itinerary: Tokyo → nature/onsen → Kyoto → Tokyo. Gabriella's recommendations are in `docs/gabrieles-japan-suggestions-brief.md`. Goal: research destinations, collect imagery, and build an interactive web experience to compare 3 trip options.

## Multi-Session Execution Strategy

This plan executes across **3 separate Claude Code sessions**, one per phase. Each phase must:
1. Save ALL findings, data, and artifacts to files within the project
2. Update `WORK_LOG.md` with what was done, blockers, strategy changes, and context for the next phase
3. Leave the project in a state where a fresh Claude Code session can pick up the next phase with full context

### Persistent Project Files
```
japan_trip/
├── PLAN.md                    # This plan (copied to project root at start)
├── WORK_LOG.md                # Updated after each phase with status + context
├── docs/
│   └── gabrieles-japan-suggestions-brief.md  # Gabriella's input (existing)
├── data/
│   └── trip-data.json         # Structured research data (Phase 1 output)
│   └── image-urls.json        # Image URLs organized by destination (Phase 2 output)
├── images/                    # Downloaded images if needed (Phase 2 fallback)
├── index.html                 # Main web page (Phase 3)
├── css/styles.css             # Styles (Phase 3)
├── js/                        # JavaScript files (Phase 3)
└── ...
```

---

## Trip Structure (shared skeleton for all 3 options)

| Dates | Location | Notes |
|-------|----------|-------|
| Mar 13-15 | Tokyo | Arrive Narita 4:40 PM on 13th. 2.5 days exploring. |
| Mar 16-18 | Nature destination | Varies by option. 3 nights with onsen. |
| Mar 19-21 | Kyoto | 3 nights. Includes Nara day trip. Bike-friendly. |
| Mar 22-23 | Tokyo (return) | 1 night. Last day activities + prep for flight. |
| Mar 24 | Fly home | Depart from Tokyo. |

### The 3 Options
- **Option A — Snow Monkey Adventure**: Jigokudani/Nagano (snow monkeys at Korakukan ryokan, Zenko-ji temple)
- **Option B — Alpine Heritage**: Takayama (old town, sake breweries, Hida beef, possible Shirakawa-go)
- **Option C — Hot Springs & Fuji**: Hakone (onsen ryokans, Mt. Fuji views, Lake Ashi, Open Air Museum)

---

## PHASE 1: Research & Trip Outlines
**Goal:** Deep research on all destinations → produce 3 structured trip outlines with curated activities

## PHASE 2: Image Collection
**Goal:** Collect 60-80+ image URLs covering all destinations and activities

## PHASE 3: Interactive Web Experience
**Goal:** Build polished, dynamic web app for comparing trip options
