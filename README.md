# Hotel AB Palace — Front-End Website

Complete, production-quality static front-end website for **Hotel AB Palace** located near Rajwada in Indore, Madhya Pradesh (established 2025).

---

## 1. Run Instructions

### Option A: Direct Local HTTP Server (Recommended)
You can run this project locally without any complex build pipeline:

```bash
# Using Ruby (Pre-installed on macOS)
ruby -run -ehttpd . -p8080

# OR using Python 3
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your web browser.

---

## 2. Placeholder Checklist (`[PASTE URL]` & Customization)

Before launching live in production, replace the following placeholder variables:

| Placeholder | File & Line | Status | Action Needed |
|---|---|---|---|
| **MakeMyTrip Listing URL** | `index.html`, `book.html` | `https://www.makemytrip.com/` | Paste your live MakeMyTrip hotel listing link |
| **Goibibo Listing URL** | `index.html`, `book.html` | `https://www.goibibo.com/` | Paste your live Goibibo hotel listing link |
| **Google Maps Embed** | `index.html`, `contact.html` | Embedded iframe | Update with exact Google Maps share iframe from your Business profile |
| **Room Tariffs** | All pages | `On request — call or WhatsApp` | Currently formatted per brief; update when fixed seasonal rate card is ready |
| **Real Photos** | `/assets/img/` | AI-generated placeholders | Replace with actual daylight photographs following `/assets/img/README.md` |

---

## 3. Aesthetic Rationale Note

> **Aesthetic Risk Taken:** We deliberately paired the inscriptional, stone-carved **`Marcellus`** display font with a stark **`IBM Plex Mono`** utility typeface and an animated **Jharokha SVG arch frame** rather than standard soft hotel templates.
> 
> **Why it fits Hotel AB Palace:** This device infuses the site with an authentic "front-desk register" voice and Holkar-era architectural dignity, balancing low-cost budget dormitory beds with undeniable heritage trust so arriving guests feel respected rather than misled.
