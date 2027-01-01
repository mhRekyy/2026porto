---
title: Meuripé
summary: A web app for splitting a coffee-shop bill through one link, named after the Acehnese word for chipping in.
problem: At the coffee shop, one person often pays for the whole table without a receipt or a record of who ordered what, then struggles to get the money back.
solution: The payer types the total and shares one link in the group chat. Friends pick their name and add their own orders without signing up, and the app shows how much of the bill nobody has claimed yet.
role: Solo project — product planning, interface design and full-stack development.
headline: One Pays Now, Everyone Settles Up Later
shortRole: Designer & developer
type: development
category: Web App · Full-stack
filters: [web, fullstack]
year: 2026
stack: [Next.js, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Motion, Zod]
featured: true
order: 3
cover: ../../assets/projects/meuripe.webp
coverAlt: Meuripé name on a yellow background above three phones showing an order list, a bill summary and group balances.
video: /videos/meuripe.mp4
links:
  demo: https://meuripe.vercel.app
  github: https://github.com/mhRekyy/meuripe

process:
  - title: Starting from the total, not the orders
    body: The total paid at the counter is the one number everybody trusts, so it comes first. Every order a friend adds is subtracted from it, and a yellow block shows what is still unclaimed. The payer can cover the rest, split it or assign it to one person.
  - title: No accounts, but not open to everyone
    body: Asking a whole table to register would kill the idea. Each group and each payer gets a long random link instead, and a leaked link can be replaced, which turns off the old one. The database refuses direct access, so every request goes through the server.
  - title: Debts that cancel out
    body: Friends take turns paying, so the app works out one net balance between two people across all open bills. A reminder for WhatsApp uses that net amount instead of chasing every bill separately.

results:
  - Live on Vercel and free to use without an account.
  - The landing page has an interactive example, so visitors can try the idea before creating a bill.

gallery:
  - src: ../../assets/projects/meuripe-flow.webp
    alt: Four phone screens showing the flow, from entering the total to a fully settled bill.
    caption: From paying the bill to everyone settled
  - src: ../../assets/projects/meuripe-desktop-phone.webp
    alt: Meuripé order and summary page in a desktop browser next to group balances on a phone.
    caption: The same bill on desktop and phone
  - src: ../../assets/projects/meuripe-landing.webp
    alt: Meuripé landing page with its tagline and an interactive example on two phones.
    caption: Landing page with an interactive example
---
