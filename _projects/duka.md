---
title: ARC Duka
permalink: /work/duka/
description: The African Ruby Community's shop. Duka is Swahili for shop.
facts:
  Status: Live, open source
  Role: Main contributor and reviewer
  Built with: Rails 8, PostgreSQL, Hotwire, Avo, Kamal
links:
  Visit: https://shop.rubycommunity.africa
  Source: https://github.com/nairuby/duka
---

It sells shirts, hoodies and mugs to a community spread over several countries. I've worked on most of it: products and variants, the cart and checkout, orders, the admin, email and deployment. I also review much of what others contribute.

## Taking M-Pesa payments

In Kenya a shop needs M-Pesa. The first version went through a payment provider, and getting signatures and callbacks right in production took several rounds. I [wrote up what I learned]({{ '/blog/2026/quikk-api/' | relative_url }}). We later moved to Safaricom's Daraja API directly, which left fewer moving parts.

M-Pesa confirms a payment by calling the shop back, and that callback shouldn't be taken on trust. The shop checks the amount against the order before marking it paid. Which payment methods are switched on is decided on the server, and an order page only opens for the person who placed it.
