# SESSION_HANDOFF — Ideal Designs Demo Website

<!-- AUTO-SNAPSHOT:START -->
<!-- AUTO-SNAPSHOT:END -->

## Notes

### What this project is
Demo website for **Ideal Designs Signs & Print** (169-17 Northern Blvd, Flushing, NY 11358) to pitch as a client project: $500–1000 dev fee + $50/month maintenance.

### Tech stack
Plain HTML/CSS/JS — no build step. Preview with `python -m http.server 8000` in project folder.
Git remote: `https://github.com/DennisD0/Demo-website.git`

### What's done
- **Full site rebuilt** from scratch after local files were lost (repo was empty)
- `index.html` — all sections complete
- `styles.css` — full UI/UX upgrade (Plus Jakarta Sans, refined cards, hero split layout, micro-interactions)
- `script.js` — sticky nav, mobile menu, gallery filter, KakaoTalk toast (4 triggers), scroll reveal with stagger, stats count-up, form validation

### Key design decisions
- Brand palette: lime #8bc53f on white/dark — NOT dark SaaS look
- Hero: left = copy + trust badges, right = floating quote card over photo background
- Quote form in hero (first thing visitors see) — primary lead capture
- Mobile sticky call bar: Call / KakaoTalk / Free Quote
- Interior Graphics tile removed from gallery (was idd-02.jpg)
- English-only (no Korean toggle)
- Real Google Maps embed (pb= URL — the only form that reliably works in iframes)

### Placeholder info that needs real values
- Phone: (718) 461-8800 — confirm with client
- KakaoTalk open.kakao link: href="#" in toast — get real link from client
- "Trusted by" marquee names are illustrative
- Review card content is illustrative — pull real text from Google Maps

### Image files (in /images/)
- idd-01, 03, 05, 06, 07, 08, 09, 10, 12, 13, 15 → Google Maps "By owner" photos
- idd-02 deliberately excluded (Interior Graphics, removed per client brief)
- Service card backgrounds: Signs=idd-01, Wrap=idd-05, Print=idd-13
- Hero background right panel: idd-01

### Pending / next steps
- Get images into the repo (compress first — currently ~5MB total)
- Confirm real phone number and KakaoTalk link with client
- Push everything to GitHub
