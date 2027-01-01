---
title: SIPUS Tambo Tanjong
summary: A library management system for a village reading house in Bireuen, Aceh — books, loans, members and daily visits in one place.
problem: The village library kept its book inventory, loans and visitor log on paper, so staff could not quickly tell which books were available or overdue.
solution: A public catalogue with category filters, a full book inventory with Excel bulk import and per-row validation, loan tracking with automatic overdue status, member and guest-book records, and a dashboard with monthly visit trends.
role: Solo full-stack developer — database design with row-level security, staff dashboard and public landing page.
headline: Moving a Village Library from Paper to Web
shortRole: Full-stack developer
type: development
category: Web App · Full-stack
filters: [web, fullstack]
year: 2026
stack: [Next.js, Tailwind CSS, Supabase, PostgreSQL, Zod]
featured: true
order: 1
cover: ../../assets/projects/sipus.webp
coverAlt: SIPUS Tambo Tanjong landing page with the headline "Tambo Tanjong sedang berbagi" next to an illustrated bookshelf and catalogue card.
links:
  demo: https://sipus-maktabah-jtt.vercel.app
  github: https://github.com/mhRekyy/SIPUS-JTT

process:
  - title: Turning a paper workflow into a schema
    body: The inventory book, loan ledger and guest book became Postgres tables on Supabase. Database triggers update a book's stock whenever it is lent or returned, and each loan's status — borrowed, returned or overdue — is worked out automatically instead of being written by hand.
  - title: A public catalogue without leaking member data
    body: Anyone can browse titles, authors and availability without signing in, but members' ID numbers and phone numbers stay private. Row-level security policies enforce that in the database itself, route middleware protects every staff page, and there is no public sign-up — staff accounts are created by an admin.
  - title: Importing inventories that already exist in Excel
    body: Retyping a whole collection by hand was not an option. The import screen previews every row and flags the ones that fail — a missing required field, a duplicate inventory number — before anything is saved. Column names are matched loosely, so the inventory sheets already used by KKN literacy teams import as they are.
  - title: A design that feels like a reading room
    body: A forest-green and warm-paper palette inspired by cloth book covers, Fraunces for headings, Manrope for the interface and IBM Plex Mono for inventory numbers, plus a folded-page "dog-ear" motif on the main cards.

# TODO(sipus-results): add real numbers — books catalogued, members, monthly visits, and whether the village still uses it.
results:
  - Live on Vercel, with a public catalogue anyone can browse from any device.
  - Staff manage books, loans, members and visits from a single dashboard with monthly visit trends.
  - Existing Excel inventories are imported in bulk instead of being retyped.

# TODO(sipus-gallery): add 2–4 screenshots (dashboard, inventory, Excel import preview, loans) to src/assets/projects/ and list them here:
#   - src: ../../assets/projects/sipus-dashboard.webp
#     alt: Staff dashboard with visit statistics and a monthly trend chart.
gallery: []
---
