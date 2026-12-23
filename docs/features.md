# Features

## Site

- 🔐 Authentication with NextAuth.js (email/password and Google), with email confirmation and password reset (resetting a password signs out every other session; sign-up, reset and resend never reveal whether an email is registered)
- 📱 Responsive design for all devices
- 🎨 Light, dark and system themes on the site and dashboard, applied before first paint (print stays light)
- 🍲 Recipe pages with ratings, bookmarks, sharing and a print view
- ✅ Ingredients to tick off, remembered for 12 hours, and copied or shared as a list scaled to your servings
- 💬 Comments on recipes and articles, which readers can edit, delete and like
- 👩‍🍳 Cook mode: one step at a time, servings scaling, step timers, and the screen kept awake
- 📶 Installable PWA with offline access to visited pages and saved recipes
- 🕒 Recently viewed recipes, with a way to clear the history, and "People also viewed" suggestions
- 🗂️ Category, cuisine and article browsing with infinite scroll
- 🔍 Full-text recipe search across titles, descriptions and content, with suggestions as you type and a results page
- 📬 Opt-in weekly email with new recipes, and one-click unsubscribe
- 🎯 SEO: schema.org JSON-LD, a generated sitemap and per-page metadata
- 📄 Contact, FAQ and privacy policy pages

## Dashboard

Editors manage content: recipes, articles, categories, cuisines, comments, media and home page sections, plus the statistics. Admins can also make people editors, email single users, manage navigation and SEO, and read the email and audit logs. Only the owner can add or remove admins, delete accounts, and send the newsletter or a broadcast by hand.

### Content

- Recipe and article management with Markdown editing, side-by-side preview and shareable draft preview links
- Safe editing: a warning before leaving with unsaved changes, Ctrl/Cmd+S to save, and a refusal to overwrite a recipe or article someone else changed meanwhile
- Bulk publish, unpublish and delete; bulk category and cuisine assignment; recipe duplication
- Home page and article sections in any order: banners, calls to action, callouts, FAQs, YouTube videos, taxonomy grids, recent comments, article lists and recipe lists. Recipe lists are picked by hand or filled automatically, for example with the newest, most viewed or trending recipes
- Media library with image uploads (UploadThing, compressed with sharp) that shows where each file is used
- Category and cuisine management, a drag-and-drop navigation editor, and SEO settings for the static pages
- Comment moderation, including deleting everything a user wrote

### People and email

- User management: roles, a one-off email to a user, and a view of unverified accounts to resend the confirmation or clear out old ones
- Newsletter page: subscriber count, digest preview, send now, and a broadcast to every subscriber
- Email log with masked recipients, and previews of every email template with a test send
- Audit log of who changed what

### Analytics

- Views, engaged reads, prints, shares and copies; traffic sources; trending content; views by category and cuisine; top and zero-result searches
- Per-recipe and per-article stats pages, and CSV export
- Privacy-friendly tracking: no raw IPs or user agents stored (a visitor is a daily-salted hash of the IP), bots filtered, at most 30 events per visitor per minute. After 90 days, search and engaged-read events are deleted and the rest anonymized by a [daily job](ci-and-deploys.md#scheduled-jobs)
