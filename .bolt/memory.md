# Project memory

## Product intent & audience

- FireAlert: academic technology-feasibility prototype for forest fire protection volunteers; demonstrates feasibility only, not a production emergency warning system. Audience is academic evaluators/instructors; source exported to GitHub.
- Single fixed persona: Nikos, forest fire protection volunteer («Εθελοντής πυροπροστασίας»), patrol area «Περιοχή περιπολίας: Μουρνιές Χανίων». No persona selector.
- Greek UI throughout, no i18n library; aligned with a reference Lovable prototype and original Figma design (exact duplication not required — Bolt visual identity preserved).
- Four phone screens: home, map, volunteer safety instructions, official warnings. Two device simulators: smartphone (left), smartwatch (right) with control panel below it; stacked on small screens.

## Brand personality & voice

- Clear, instructional, safety-oriented tone; persistent simulated/academic disclaimers («Φανταστική επίσημη προειδοποίηση – Προσομοίωση»; warnings screen states app is not connected to 112 or any public authority).
- Five fixed volunteer safety instructions presented as separate, clearly readable (numbered) items.
- Official warnings screen includes: «Περιοχή: Μουρνιές Χανίων», «Εκπαιδευτική προσομοίωση», «Δεν γίνεται ζωντανός έλεγχος 112», and advice to consult 112/Πολιτική Προστασία for real warnings — clearly separated from the simulated warning.

## Visual design & UX direction

- Risk wording: «Χαμηλός κίνδυνος» (green), «Αυξημένος κίνδυνος» + «Μη επιβεβαιωμένη ένδειξη αισθητήρων» (orange), «Υψηλός κίνδυνος» (red); consistent risk banner on all screens.
- Home: FireAlert header, risk level, role, patrol area, current warning with confirmation status, «Προβολή στον χάρτη», bell icon.
- Persistent header: FireAlert header + functional notification bell on every phone screen; bell opens official warnings.
- Map (taller inside the phone): Leaflet/OSM, exactly two markers with permanent labels — «Θέση Νίκου» on the blue user pin, «Αισθητήρας καπνού» on an antenna-icon sensor pin (FA-02). Compact legend below the map («Θέση Νίκου (εικονική)», «Αισθητήρας καπνού»). OSM attribution, zoom and recenter controls preserved. Old «Μετρήσεις σταθμού FA-02» button removed.
- Measurements panel: appears only after clicking the sensor marker, directly below the map (no separate screen). Labels: «Μετρήσεις αισθητήρων», «Μουρνιές – FA-02», «Νότια Μουρνιών», «Προσομοιωμένα δεδομένα», «Θερμοκρασία», «Υγρασία», «Καπνός», «Τελευταία μέτρηση». Smoke shown as red «Ανιχνεύτηκε» (not «Ναι») when detected. Sensor selection resets on each map open.
- Navigation flow: Home → Map → Sensor measurements → Instructions → Official warnings; forward navigation uses prominent primary buttons colored by scenario (red in high risk), return navigation uses neutral light secondary buttons. Specified buttons per screen: map («Οδηγίες προστασίας εθελοντή», «Επιστροφή στην αρχική οθόνη»), instructions («Έλεγχος επίσημων προειδοποιήσεων», «Επιστροφή στον χάρτη», «Επιστροφή στην αρχική οθόνη»), warnings («Επιστροφή στον χάρτη», «Επιστροφή στην αρχική οθόνη»). No forced detour through home.
- Smartphone content is vertically scrollable so panel and nav buttons stay accessible. Reduced-motion CSS guard for watch vibration animation.

## Decisions, constraints & rationale

- Pure frontend, in-memory simulated data; no auth, database, backend, real sensors, external sensor APIs, emergency-service integrations, or paid/API-key services.
- Three scenarios drive all state; exact FA-02 values with no random variation: normal = 28°C, 48%, no smoke (green); possible wildfire and fictional official warning = 39°C, 19%, smoke detected (orange/red). Official warning is the initial scenario. «Τελευταία μέτρηση» timestamp updates on each scenario selection.
- Scenario changes update phone, watch, map marker, and measurements instantly via shared state without leaving the current phone screen.
- Tech stack: React + TypeScript + Vite + Tailwind + Leaflet (only added dependency), lucide-react icons; `@/` alias per `.bolt/prompt` global rules.
- Single FA-02 sensor station; README updated for the refined navigation, labels, and FA-02 behavior; TypeScript check and production build pass.
- User prefers targeted corrections only — no scope creep; has previously asked twice for removal of duplicate notification UIs.

## Open questions & assumptions

- Reduced-motion support via CSS guard is assumed sufficient; no explicit user confirmation yet.
- FA-02 sensor coordinates are simulated/approximate; no persistence across reloads.
- OSM tiles assumed to load without API keys.