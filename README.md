# Trip Planner

A calm day and trip planner that works offline and installs on a phone's home screen.
Live at **https://jazon3.github.io/trip-planner/**.

- **Day:** morning, afternoon and evening plans; tap the circle to stamp something done; an Up next card with directions on today.
- **Calendar:** any month, with trips shaded and coloured dots for what's planned.
- **Ideas:** everything not on a day yet, with search and a filter by label; open one to read its notes and put it on any date. Each idea gets a small sticker from its name, can start with notes and a checklist, and goes on a day with one Plan button. Every part of a day has its own add button.
- **Scenes, buddies and souvenirs:** each day opens with a drawing of where you are under a sky that follows the clock. Two animals you choose live in it and react to the day, finished days are postmarked, and each finished plan puts a matching souvenir on a shelf in Play.
- **Plans that are also to-dos:** any plan can have a checklist, repeat (on set days, or some days after it was last done), reminders, a priority and tags. Reminders show while the app is open; a web app can't ring a closed phone, so each can be added to the phone's calendar, which can.
- **Seasons:** a painted background for each month, ten more for holidays, and a different little stamp for every day of the year. Lunar festivals follow Hong Kong Observatory dates up to 2050. The paintings for the next two months are saved for offline use, apart from the app, so updates stay small. The day's scene and the buddies' train cabin change with the date too.
- **Play:** a capsule machine that turns points into outfits for your buddy: 60 of them, 110 counting colors. A day you keep within your day budget earns 10 points, plus 1 for every 10% you were under. A spin costs 10.
- **Two people, together on trips:** on ordinary days the app is just yours. On the days of a trip you're both on, the other person joins, with their own budget, points and outfits. A file from More starts them off with their own copy, holding the trip and what is theirs, and nothing about your own days. "You" is always whoever holds the phone: opening a backup from another phone asks whose this one is, and More can switch a phone that was set up as the wrong person. Each of you can give the other a nickname, which stays on your own phone.
- **Money:** shared spending for two people in RMB, HK dollars, Macau patacas or US dollars, shown in US dollars at your own rates, with day, week, month and trip budgets for each person, red warnings when one is broken, a monthly recap, a budget pie each, your own categories and a running "who owes whom". Receipts can be searched and used again.
- **Bookings:** trains, flights and hotels on their day, with ticket photos that open offline.
- **Two phones:** each person logs on their own phone and sends a file; the other adds it from More. Entries are matched by id, so nothing is counted twice, and deleted entries stay deleted.
- **More (⋯):** save or restore a backup file, copy a trip's plan as text, and add or change trips.

Everything is saved on the phone only (plans in local storage, photos in IndexedDB). Save a backup now and then.

## Updating an installed copy

Open the app with internet. The new version downloads in the background; close the app fully and open it again.
From this version on, the app also shows "The app was updated" with a Reload button when that happens.
The first version's saved plan moves over automatically the first time the new version opens.

## Working on it

The app's source is in `app/` (React, TypeScript, Vite, Tailwind). The files at the top of this repository are the built app that GitHub Pages serves.

```bash
cd app && pnpm install      # once
python3 app/tools/build.py  # from the repository root: builds and replaces the served files
```

`app/tools/build.py` also writes `sw.js`, the offline worker, with a new version name whenever any file changes. That new name is what makes installed copies update.

Fonts: Barlow and Barlow Condensed, SIL Open Font License (see `fonts/OFL-*.txt`).
