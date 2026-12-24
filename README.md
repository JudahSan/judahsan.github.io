# judahsan.github.io

The source for [judahsan.github.io](https://judahsan.github.io), built with Jekyll. It has its own layouts, one stylesheet, and one small script for the scavenger hunt. Light and dark follow the visitor's system setting.

## Running it

You need Ruby 3.4 and Bundler.

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

If the build stops with a permission error, `_site` and `.jekyll-cache` are probably left over from the old Docker setup and owned by root. Both are generated, so remove them and try again:

```bash
sudo rm -rf _site .jekyll-cache
```

## Making a change

1. Work on `super`, the default branch.
2. If you changed `_data/cv.yml`, run `bin/cv-pdf` so the PDF matches, and commit both. It needs Chrome or Chromium.
3. Build and check:

   ```bash
   bundle exec jekyll build && bin/check
   npm ci                      # first time only
   npx prettier --check .      # --write to fix
   ```

4. Commit and push. The site deploys itself in a minute or two.

For something bigger, open a pull request into `super`. It gets built and checked, and goes live when merged.

## Where things are

| To change                | Edit                               |
| ------------------------ | ---------------------------------- |
| Home, Games, Work, About | `_pages/`                          |
| A project page           | `_projects/`                       |
| A post                   | `_posts/YYYY-MM-DD-title.md`       |
| The CV and tech stack    | `_data/cv.yml`, then `bin/cv-pdf`  |
| Books                    | `_data/reading.yml`                |
| Menu and footer links    | `_data/nav.yml`, `_data/links.yml` |
| Old URLs                 | `_data/redirects.yml`              |
| Scavenger hunt clues     | `assets/js/hunt.js`                |
| Styles                   | `assets/css/main.css`              |

A new post starts like this:

```yaml
---
title: "Post title"
date: 2026-01-31 09:00:00
description: "One sentence about it."
tags: [go, guide]
---
```

If you move or remove a page, add its old address to `_data/redirects.yml`.

## The scavenger hunt

Three clues are dealt from the pool in `assets/js/hunt.js` every Monday (UTC), the same three for everyone. Add clues in threes so that each one gets used before the pool is reshuffled. Each clue names the page and the element where its marker appears, so if you rename or remove a page, update its clue too.

## Deployment

`.github/workflows/deploy.yml` builds and checks every pull request into `super`. On a push to `super` it also publishes the result to `gh-pages`, which GitHub Pages serves. Don't edit `gh-pages` by hand.

`master` holds the old version of the site, from before the 2026 rebuild. Nothing is deployed from it.

## Credits

The typeface is Hanken Grotesk, under the SIL Open Font License.
