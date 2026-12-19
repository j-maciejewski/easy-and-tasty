# Features

## Site

- 🔐 Authentication with NextAuth.js (email/password and Google), with email confirmation and password reset (resetting a password signs out every other session; sign-up never reveals whether an email is registered)
- 📱 Responsive design for all devices
- 🎨 Light, dark and system themes on the site and dashboard, applied before first paint (print stays light)
- 🍲 Recipe pages with ratings, comments, bookmarks, sharing, a print view and tappable ingredients to tick off
- 👩‍🍳 Cook mode: one step at a time, servings scaling, step timers, and the screen kept awake
- 📶 Installable PWA with offline access to pages already visited
- 🕒 Recently viewed recipes and "People also viewed" suggestions
- 🗂️ Category, cuisine and article browsing with infinite scroll
- 🔍 Full-text recipe search across titles, descriptions and content, with a results page
- 🎯 SEO: schema.org `Recipe` JSON-LD, a generated sitemap and per-page metadata
- 🧩 Editable home page and article sections (recipe groups, callouts, YouTube videos)

## Editor dashboard

- Recipe and article management with Markdown editing, side-by-side preview and shareable draft preview links
- Comment moderation and bulk actions
- Media library with image uploads (UploadThing, compressed with sharp)
- Category, cuisine and user management
- Drag-and-drop navigation and homepage section editors
- Reader analytics: views, engaged reads, prints, shares and copies; traffic sources; trending content; views by category and cuisine; top and zero-result searches
- Per-recipe and per-article stats pages, and CSV export
- Privacy-friendly tracking: no raw IPs or user agents stored (a visitor is a daily-salted hash of the IP), bots filtered, at most 30 events per visitor per minute. After 90 days, search and engaged-read events are deleted and the rest anonymized by `/api/cron/anonymize-events`, which Vercel Cron calls daily (`vercel.json`)
