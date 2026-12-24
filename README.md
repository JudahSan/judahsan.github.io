# judahsan.github.io

My site, built with Jekyll. Custom layouts, one stylesheet, no JavaScript apart from analytics.

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
bundle exec jekyll build && bin/check
```

| To change      | Edit                                              |
| -------------- | ------------------------------------------------- |
| Home and lists | `_pages/`                                         |
| A project page | `_projects/`                                      |
| A post         | `_posts/YYYY-MM-DD-title.md`                      |
| The CV         | `_data/cv.yml`, then run `bin/cv-pdf` for the PDF |
| Old URLs       | `_data/redirects.yml`                             |

Pushing to `super` builds, checks and deploys the site. Pull requests are built and checked only.

The typeface is Hanken Grotesk, under the SIL Open Font License.
