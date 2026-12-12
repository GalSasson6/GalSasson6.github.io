# Project Data Schema — Agent Handoff Guide

This portfolio template is **100% data-driven**. To populate or update the site with collected project data, you only need to edit:

- `public/data/projects.json` — all profile metadata and project entries
- `public/media/` — project thumbnails and screenshots (`.png`, `.jpg`, `.webp`, `.svg`)
- `public/demos/<project-id>/` — optional self-contained static web builds (HTML/JS/CSS) for the **Interactive Play** tab

> **GitHub Pages compatibility rule:** Always use **relative paths** starting with `./` (e.g. `./media/mindmap.png`, `./demos/drift/index.html`) so assets work at both `https://galsasson6.github.io/` and `https://galsasson6.github.io/<repo>/`.

---

## JSON Structure (`public/data/projects.json`)

```json
{
  "profile": {
    "handle": "GAL.LAB",
    "name": "Gal Sasson",
    "role": "Software Engineer · AI, 3D Graphics & Embedded Systems",
    "bio": "Short 1-2 sentence bio shown in the workbench header.",
    "githubUrl": "https://github.com/GalSasson6",
    "email": "optional@example.com",
    "location": "Israel",
    "statusText": "SYS ONLINE // 8 MODULES LOADED"
  },
  "categories": [
    { "id": "all", "label": "All Modules", "shortCode": "ALL" },
    { "id": "ai", "label": "AI & Apps", "shortCode": "AI" },
    { "id": "games", "label": "3D & Games", "shortCode": "3D" },
    { "id": "hardware", "label": "Hardware", "shortCode": "HW" },
    { "id": "systems", "label": "Systems", "shortCode": "SYS" }
  ],
  "projects": [
    {
      "id": "unique-kebab-slug",
      "code": "MOD-01",
      "title": "Human-Friendly Project Name",
      "tagline": "One punchy line (max ~85 chars) shown on the card.",
      "summary": "2 to 4 crisp sentences explaining what the project does, the engineering challenge, and why it's interesting.",
      "category": "ai | games | apps | automation",
      "categories": ["ai", "apps"],
      "order": 1,
      "hidden": false,
      "showInGraph": true,
      "featured": true,
      "status": "live | playable | prototype | hardware | archived",
      "visibility": "public | private | local",
      "year": "2026",
      "accent": "#22d3ee",
      "tech": ["Next.js", "TypeScript", "Gemini AI"],
      "highlights": [
        "Key technical achievement or feature #1",
        "Key technical achievement or feature #2",
        "Key technical achievement or feature #3"
      ],
      "thumbnail": "./media/example-thumb.png",
      "screenshots": [
        {
          "src": "./media/example-1.png",
          "caption": "Short description of what is visible in the screenshot",
          "frame": "browser | phone | hardware | wide"
        }
      ],
      "interactive": {
        "type": "iframe",
        "url": "./demos/example-demo/index.html",
        "aspectRatio": "16/10",
        "controlsHint": "WASD to drive · Space handbrake · R reset",
        "launchLabel": "Launch Live Playable"
      },
      "links": {
        "repo": "https://github.com/GalSasson6/repo-name",
        "live": "https://example.com",
        "video": "https://youtube.com/..."
      },
      "mentions": [
        { "label": "LinkedIn Post", "url": "https://www.linkedin.com/..." },
        { "label": "Devlog", "url": "https://..." }
      ],
      "oledText": "SHORT 2-LINE TICKER FOR 128x40 OLED HUD"
    }
  ]
}
```

---

## Field Notes for the Data-Collecting Agent

1. **`interactive` is optional:** Include it whenever a project has a static web demo (like a Vite/Three.js build placed in `public/demos/<slug>/` or a live URL that allows iframe embedding). When present, the project gets a glowing **PLAYABLE** badge and an **Interactive Play** tab inside the inspector modal.
2. **`screenshots` and `thumbnail` are optional:** If omitted, the UI renders a sleek cyber-blueprint fallback automatically — no broken images.
3. **`tech` powers the Constellation Graph:** Reuse consistent names across projects (e.g., `"Gemini AI"`, `"Three.js"`, `"TypeScript"`, `"Python"`, `"Docker"`, `"React"`, `"C++"`) so the interactive link graph connects related modules cleanly.
4. **`frame` options for screenshots:**
   - `"browser"` — dark cyber browser chrome bar (default for web apps)
   - `"phone"` — iPhone-style slim bezel (great for mobile apps like *Nourish*)
   - `"hardware"` — rugged matte display bezel with corner screws (great for *ESP32* / *OLED*)
   - `"wide"` — edge-to-edge widescreen frame (great for 3D games / Unity captures)
5. **`accent` hex suggestions:** Cyan `#22d3ee`, Emerald `#10b981`, Amber `#f59e0b`, Violet `#a78bfa`, Rose `#fb7185`, Sky `#38bdf8`.
