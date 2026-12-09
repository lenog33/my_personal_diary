# My Personal Diary

A small diary app built with **React**, **Vite** and **Tailwind CSS**. Entries are stored in the browser's `localStorage`, so they survive a page reload.

**Live demo:** _coming soon (Render)_

## Features

- **Add Entry** button opens a modal with a form (title, date, image URL, content)
- All fields are required; empty fields block the submission
- Only **one entry per day**: if the selected day already has an entry, you are asked to come back tomorrow
- Entries are saved in `localStorage` and loaded when the app starts
- Entries are shown as cards (image, date, title), **newest first**
- Clicking a card opens a modal with the full entry
- Modals close with the button, the **Escape** key or a click on the dark background

## Component tree

```
App                 ← owns state: entries, isAddModalOpen, selectedEntry
├── Header          ← "Add Entry" button
├── EntryList       ← sorts entries newest → oldest
│   └── EntryCard   ← one card per entry, click opens the detail modal
├── AddEntryModal   ← uses Modal
│   └── EntryForm   ← controlled inputs + validation
└── ViewEntryModal  ← uses Modal
    └── EntryDetails
```

`Modal` is a shared wrapper (backdrop, box, close button, Escape key) that both modals use via `children`.

## Getting started

```bash
npm install
npm run dev      # start the dev server on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint     # run oxlint
```

## Deployment (Render, static site)

| Setting           | Value                          |
| ----------------- | ------------------------------ |
| Build command     | `npm install && npm run build` |
| Publish directory | `dist`                         |
