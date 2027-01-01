---
title: HueMind
summary: A visual moodboard and asset vault for creatives, with AI colour-palette extraction and smart tagging.
problem: Designers keep references scattered across folders, chats and bookmarks, which makes them hard to find and to share with clients.
solution: One vault to collect visual references, with AI palette extraction, automatic tags, client-ready share links and multi-tenant team collaboration.
# TODO(huemind-role): confirm — solo or team project, and the context (course, competition, personal)?
role: Full-stack developer — product design and development.
headline: One Vault for Every Visual Reference
shortRole: Full-stack developer
type: development
category: Web App · Full-stack
filters: [web, fullstack, ai-ml]
year: 2026
# The HueMind README is still the Next.js template; this stack comes from the source code
# (package.json and huemind-backend/main.py). TODO(huemind-stack): confirm.
stack: [Next.js, Tailwind CSS, Framer Motion, Supabase, FastAPI, scikit-learn, Hugging Face BLIP]
featured: false
order: 5
cover: ../../assets/projects/huemind.webp
coverAlt: HueMind landing page with the headline "The intelligent visual brankas for creatives" on a light background.
links:
  demo: https://hue-mind.vercel.app

# TODO(huemind-process): written from the source code, not a README — check every step.
process:
  - title: An AI service for every upload
    body: A separate Python service built with FastAPI analyses each image. K-means clustering (scikit-learn) pulls out its dominant colours, and Salesforce's BLIP captioning model describes it so tags can be generated automatically. The results are saved straight to Supabase.
  - title: Keeping a heavy model away from the frontend
    body: The captioning model is too large for a serverless function, so the AI service runs in its own Docker container while the Next.js app stays on Vercel and only calls its API.
  - title: Workspaces for teams and clients
    body: References live in workspaces and moodboards, so a team can collect assets together and send a client a share link instead of a folder of files.

# TODO(huemind-results): add outcomes — users, assets uploaded, feedback, awards.
results:
  - Live on Vercel, with palette extraction and automatic tagging running on every upload.

# TODO(huemind-gallery): add 2–4 screenshots (dashboard, moodboard, asset panel with palette, share page) to src/assets/projects/ and list them here.
gallery: []
---
