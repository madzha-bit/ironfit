# IronFit — Midterm 2

Gym website (HTML, CSS and plain JavaScript). Same team, topic and website as Midterm 1.
Live link (GitHub Pages): https://madzha-bit.github.io/ironfit/

## Midterm 2 features

| # | Feature | Owner | Page | File |
|---|---------|-------|------|------|
| R1 | Burger menu (opens/closes, closes on link click) | Turarbek Ernur | every page | js/common.js |
| R2 | Dark / light theme: the `dark` class on `<body>`, saved in localStorage as `"dark"` / `"light"` | Matov Emir | every page | js/common.js |
| R3 | Group classes: cards from data (10 objects) with search and category filter, "nothing found" message | Zharylkassyn Madina | index.html | data/items.json, js/index.js |
| Bonus | R3 data loaded with `fetch` and `async/await` from `data/items.json`, with "Loading…" and error messages | Zharylkassyn Madina | index.html | js/index.js |
| R4 | Booking form validation: rules in HTML + Constraint Validation API, checked on blur / input / submit, messages next to fields, success message, form cleared | Matov Emir | prices.html | js/prices.js |
| E1 | Sort the cards by price or name, both directions | Zharylkassyn Madina | index.html | js/index.js |
| E2 | Favourites: button on each card, counter in the header, saved in localStorage | Turarbek Ernur | every page (counter), index.html (buttons) | js/common.js, js/index.js |

## Structure

```
index.html  trainers.html  prices.html
css/style.css
js/common.js  js/index.js  js/prices.js
data/items.json
img/
```

## Notes

- Midterm 1 fixes: removed the broken `.card .trainer-title` rule (it had `weight` instead of `width`), and the third zone card is centered only on tablet width, so it does not break the desktop row.
- The burger menu was a CSS checkbox hack in Midterm 1; it is now a real button controlled by JavaScript.
- The "Choose plan" buttons now lead to the booking form instead of `mailto:`.
