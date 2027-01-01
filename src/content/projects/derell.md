---
title: Derell
summary: A Windows app that turns the top edge of the screen into a small companion for music, focus timers, tasks and prayer times.
problem: Small things like skipping a song, starting a timer or checking the next prayer time keep pulling you out of what you are working on.
solution: A notch at the top of the screen that opens on hover. It holds music controls with lyrics, a focus timer, tasks with reminders, prayer times, screen time, a clipboard history and offline voice dictation, each of which can be switched off. Rell, a two-eyed mascot, reacts to what is happening.
role: Solo project — product idea, interface and mascot design, Windows development, website and releases.
headline: A Small Companion at the Top of Your Screen
shortRole: Designer & developer
type: development
category: Desktop App · Windows
filters: [desktop]
year: 2026
stack: [C#, .NET 8, WPF, Win32, whisper.cpp]
featured: true
order: 2
cover: ../../assets/projects/derell.webp
coverAlt: Derell home panel with the mascot Rell, the time and upcoming tasks, above the Derell name on a lime background.
video: /videos/derell.mp4
links:
  other:
    label: Website & download
    url: https://mhrekyy.github.io/derell/

process:
  - title: Staying light while always running
    body: An app that never closes has to stay out of the way. Every feature is a separate module that is only created when it is switched on, updates come from Windows events instead of constant checking, and animations run only while they are visible. Idle memory measured 64–73 MB, under the 80 MB budget I set.
  - title: Updates that cannot be faked
    body: Derell updates itself from its public website, so a hijacked download would be dangerous. Each release is signed with a key that never leaves my computer, and the app checks the signature, size and hash before installing. If anything fails, the old version keeps running.
  - title: Private by default
    body: Tasks, settings and clipboard history stay on the computer, and there is no tracking. Dictation runs offline with whisper.cpp, so recordings are never uploaded.
  - title: A mascot made of two eyes and a mouth
    body: Rell went through several redesigns before it became three simple shapes. The same rounded strokes are used for the timer, the charts and the prayer-time ruler, so the whole app feels like one character.

results:
  - Version 0.7.0 is free to download from the project website.
  - Tested from the public site, an older version updated itself to the new one in 43 seconds.
  - 50 automated tests pass.

gallery:
  - src: ../../assets/projects/derell-features.webp
    alt: Four Derell panels, showing the focus timer, prayer times, screen time and tasks.
    caption: Focus, prayer times, screen time and tasks
  - src: ../../assets/projects/derell-rell.webp
    alt: Six expressions of the mascot Rell, from alert and happy to surprised and sleepy.
    caption: Rell's expressions
  - src: ../../assets/projects/derell-music.webp
    alt: Derell music panel open at the top of a laptop screen, with album art and playback controls.
    caption: Music controls, coloured by the album art
  - src: ../../assets/projects/derell-website.webp
    alt: Derell website with a working notch demo at the top and a Windows download button.
    caption: The website, with a notch visitors can try
---
