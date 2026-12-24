---
title: TMS Companion
permalink: /work/tms-companion/
description: A companion for the Topical Memory System, for memorising scripture and keeping up with it.
facts:
  Status: Live, since 2023
  Role: Design and development
  Web: React, TypeScript, Vite
  Android: Flutter, Riverpod, Firebase
links:
  Web app: https://tms-companion.netlify.app
  Google Play: https://play.google.com/store/apps/details?id=com.tmscompanion.app
shots:
  - src: /assets/img/tms/home.webp
    alt: Home screen with a verse for the day, a review streak and shortcuts
    caption: Home
  - src: /assets/img/tms/verse.webp
    alt: A verse card with buttons to hide the text, journal about it or save it
    caption: Reviewing a verse
  - src: /assets/img/tms/guess.webp
    alt: A word puzzle asking for the Bible figure who built an ark
    caption: Guess the Bible
---

It's built for small groups, campus ministries and anyone working through the verses alone. There are two versions of it.

**The web app** came first. It installs from the browser, so it works on whatever phone or laptop someone already has, without an app store.

**The Android app** goes further, because a native app can. It plays verses aloud with lock-screen controls, sends reminders, puts a verse on the home screen, and keeps saved verses and prayer lists on the phone.

## What's in it

- The full verse series and the GRID books, with a hide-the-text mode for recall
- Search by reference, topic or any words in the verse, which also works offline
- Memory games, including fill in the blank and typing a verse from memory
- A journal, a prayer list, a songbook with chords, and illustrated study guides
- Several languages

## Keeping search cheap

Search runs over the verses already cached on the phone rather than querying the database. It keeps working without a connection, and typing doesn't cost any extra reads.
