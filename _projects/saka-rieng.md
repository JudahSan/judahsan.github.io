---
title: Saka Rieng
permalink: /games/saka-rieng/
description: A scavenger hunt game you play in the real world, with friends, classmates or a whole camp.
facts:
  Status: On Google Play, in active development
  Role: Design and development
  Built with: Flutter, Riverpod, Firebase
links:
  Google Play: https://play.google.com/store/apps/details?id=com.sakarieng.app
shots:
  - src: /assets/img/saka-rieng/home.webp
    alt: Home screen with buttons to join or host a game, a daily riddle, and a list of managed hunts
    caption: Camp, where every hunt starts
  - src: /assets/img/saka-rieng/clue.webp
    alt: An active quest showing a parchment map, a riddle and a box for the answer
    caption: Working on a clue
  - src: /assets/img/saka-rieng/found.webp
    alt: A treasure chest and the words Well Done, Hunter
    caption: Getting one right
---

One person is the game master. They write a trail of clues, share a short code, and teams race to finish it. A clue can be a riddle, a place you have to physically reach, or a photo. A guide called Saka comes along and nudges you when you've been stuck for a while.

## Playing where there's no signal

Camps and nature trails are where this game makes the most sense, and also where phones lose signal. So after a team has joined and been let in, the hunt can carry on offline.

Clues are stored on the phone. Riddle answers and GPS distances are checked there too. Progress that can't be sent goes into a queue and is delivered when the connection returns.

Two cases took some care:

- **A write that can never succeed.** A finished hunt can't be finished twice, so the server refuses a repeat. The app tells that apart from a dropped connection: network failures are retried, and refusals are dropped so they don't sit in the queue forever.
- **A phone with no history.** If someone signs in on a fresh phone with no signal, the app can't know how far their team got. It waits to hear from the server before saving anything, so a blank start never overwrites real progress.

## Hosting a hunt

The quest builder is a list of clues you can add to and reorder, with a map for placing GPS checkpoints and an optional hint for each clue. There are ready-made hunts to start from, including a few set in Mombasa. While a hunt is running, the game master approves teams and watches their progress live.

Photo clues are deliberately simple. Players take the photo with their own camera and send it to the game master however they normally talk. The game master replies with a code that unlocks the next clue, and the app never uploads anyone's pictures.

## Between hunts

There's a daily riddle, and scrambled place names from around Kenya, so there's something to do when you're not out on a trail.
