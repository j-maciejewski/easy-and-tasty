# Features

What the site and its dashboard do. For pictures, see [Screenshots](screenshots.md).

- [Site](#site): [finding recipes](#finding-recipes), [reading and cooking](#reading-and-cooking), [saving and taking part](#saving-and-taking-part), [across the site](#across-the-site)
- [Dashboard](#dashboard): [content](#content), [keeping content right](#keeping-content-right), [people and email](#people-and-email), [analytics](#analytics)

## Site

### Finding recipes

- 🔍 Full-text search across titles, descriptions and content, with suggestions as you type. Accents don't matter: "zurek" finds "Żurek"
- 🥗 Filters for diet (vegetarian, vegan, gluten-free, dairy-free), maximum time and difficulty, on all recipes and in search
- ↕️ Sorting by newest, name, top rated and quickest. Top rated weighs the number of ratings, so a single five-star vote doesn't win. Search results stay in order of best match
- 🗂️ Browsing by category, by cuisine and by main ingredient (`/ingredients`), with infinite scroll
- 🚫 Hide what I can't eat: pick ingredients, and recipes containing them disappear from lists, search and suggestions. A hidden recipe still opens from a link, with a notice above its ingredients. The choice stays on the device
- 🍽️ Set menus (`/menus`): whole meals such as a Christmas dinner, arranged by course
- 📰 Articles and guides, with their recipes embedded. Recipes link back under "Featured in"
- 🕒 Recently viewed recipes, with a way to clear the history, and "People also viewed" suggestions

### Reading and cooking

- 👩‍🍳 Cook mode: one step at a time, with step timers, ingredients to tick off, and the screen kept awake where the browser allows it
- ➗ Servings that scale every amount in the ingredient list; pack and tin sizes stay as written
- ⚖️ Metric by default, with US units for ingredient amounts and temperatures as an account setting (signed-out readers can switch on the kitchen conversions page). Weights and volumes written inside the steps stay metric
- 👆 Tap an ingredient underlined in a step to see how much you need, on the page and in cook mode
- ⏱️ Total, preparation and cooking time, difficulty, a budget label (cheap, medium or pricey) and diet labels
- 🧮 Kitchen conversions (`/kitchen-conversions`): cups to grams, spoons, ounces and oven settings, plus a baking tin converter. Recipes that name one clear tin size open it with that tin filled in
- ✅ Ingredients to tick off, remembered for 12 hours, and copied or shared as a list scaled to your servings
- 🖨️ A print view without menus, comments and buttons

### Saving and taking part

These need a free account, except reporting a mistake.

- 🔖 Bookmarks, sorted into private collections such as "Christmas" or "Weeknight dinners"
- ⭐ Ratings from one to five stars
- 💬 Comments on recipes and articles, which readers can edit, delete, like, reply to, and sort by newest or most liked. Each shows its author's avatar, and replies from the team carry a badge
- 🚩 "Report a mistake" on every recipe: anonymous, no account needed
- 👤 An account page (`/account`) to change your name, pick an emoji avatar (new accounts start with a random one), and set the weekly email, your units and the ingredients you don't eat
- 📬 Opt-in weekly email with new recipes, and one-click unsubscribe

### Across the site

- 🔐 Email and password or Google sign-in, with email confirmation and password reset. Resetting a password signs out every other session, and sign-up, reset and resend never reveal whether an email is registered
- 🎨 Light, dark and system themes on the site and dashboard, applied before first paint (print stays light)
- 📱 Responsive layout for phones, tablets and desktops
- 📶 Installable PWA with offline access to visited pages and saved recipes
- 🎯 SEO: schema.org JSON-LD, a generated sitemap and per-page metadata
- 📄 Contact, FAQ and privacy policy pages

### What to rely on

- **Diet labels, budgets and prep and cook times are estimates.** They were worked out from the recipe text, not tested in a lab or priced in a shop. Brands, portions and kitchens differ.
- **Hiding ingredients is not an allergy guarantee.** It goes by ingredient names and can miss some. With an allergy, always check the full ingredients and the labels yourself. It doesn't filter the home page, related recipes, saved recipes or recently viewed.

## Dashboard

There are three staff roles:

| Role | Can do |
| --- | --- |
| Editor | Recipes, articles, menus, categories, cuisines, media, home page sections, comments, reports and statistics |
| Admin | Everything above, plus making people editors, emailing single users, navigation, SEO, and the email and audit logs |
| Owner | Everything above, plus adding and removing admins, deleting accounts, and sending the newsletter or a broadcast by hand. There is only one |

### Content

- Recipe and article editors with Markdown, side-by-side preview and shareable draft preview links
- Recipe details: total, prep and cook time, servings, difficulty, budget, diets, categories and cuisines
- Menu editor: pick published recipes, give each a course and drag them into order
- Home page and article sections in any order: banners, calls to action, callouts, FAQs, YouTube videos, taxonomy grids, recent comments, article lists and recipe lists. Recipe lists are picked by hand or filled automatically, for example with the newest, most viewed or trending recipes
- Bulk publish, unpublish and delete; bulk category and cuisine assignment; recipe duplication
- Media library with image uploads (UploadThing, compressed with sharp) that shows where each file is used
- Category and cuisine management, a drag-and-drop navigation editor, and SEO settings for the static pages

### Keeping content right

- Safe editing: a warning before leaving with unsaved changes, Ctrl/Cmd+S to save, and a refusal to overwrite something another person changed meanwhile
- Reader reports: a list of reported mistakes to resolve, reopen or delete, with the open count in the sidebar
- Broken content: missing images, categories and cuisines, links to pages that don't exist or aren't published, and sections with nothing to show
- Comment moderation, including replies and deleting everything a user wrote

### People and email

- User management: roles, a one-off email to a user, and a view of unverified accounts to resend the confirmation or clear out old ones
- Newsletter page: subscriber count, digest preview, send now, and a broadcast to every subscriber
- Email log with masked recipients, and previews of the account emails with a test send
- Audit log of who changed what

### Analytics

- Views, engaged reads, prints, shares and copies; traffic sources; trending content; views by category and cuisine; top and zero-result searches
- Per-recipe and per-article stats pages, and CSV export
- Privacy-friendly tracking: no raw IPs or user agents stored (a visitor is a daily-salted hash of the IP), bots filtered, at most 30 events per visitor per minute. After 90 days, search and engaged-read events are deleted and the rest anonymized by a [daily job](ci-and-deploys.md#scheduled-jobs)
