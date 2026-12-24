---
title: RubyConf Africa
permalink: /work/rubyconf-africa/
description: The website for the African Ruby Community's annual conference in Nairobi.
facts:
  Status: Live, open source
  Role: Main contributor
  Built with: Jekyll, Tailwind CSS, GitHub Actions
links:
  Visit: https://rubyconf.africa
  Source: https://github.com/nairuby/rubyconf.africa
---

I've worked on the site since the 2024 conference, along with helping on the technical side of the event itself.

## Letting organisers edit it

Speakers and schedules change right up to the day. That content now lives in Google Sheets, where the organisers already work. A GitHub Action pulls it in, and the site builds the schedule and a page for each speaker from it.

## Keeping the old years

Conference sites tend to disappear. Every edition back to 2015 is still up at its original address. At first that meant carrying two CSS frameworks side by side while the main site moved to Tailwind. The older years now sit in their own archive as plain HTML, so they need no build step and can't be broken by changes to the current site.
