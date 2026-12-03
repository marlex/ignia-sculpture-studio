# Ignia Institution — conventions

## Typography weight rule

`font-display` (Albert Sans) is used site-wide for every heading and
title: section headings ("Esculturas", "Escultores", "Coleccionistas",
"Ignia aprende"...), work titles, artist names, modal/toolbar titles,
article titles.

**Every one of them is `font-medium`. No exceptions, no per-page
variation.** Never write `font-display` together with `font-semibold`,
`font-bold`, or any other weight. If a heading currently uses
`font-semibold`, that's a bug — fix it to `font-medium`, don't add a
new weight to "fit" the context.

The one deliberate exception to the whole `font-display` convention is
the very large hero/opener headline on profile and landing pages
(`fontWeight: 300`, set inline via `style`, not Tailwind) — that's a
distinct, intentionally lighter display treatment for full-bleed hero
text, not a title/heading in the above sense.

Before adding any new heading, check an existing one at the same
visual tier (section heading vs. card/work title vs. modal title) and
copy its exact classes rather than inventing a new size or weight.
