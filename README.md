# The Alium - Blog

The community blog GitHub Pages repository for [alium.p1ka.eu](https://alium.p1ka.eu/).

[![GitHub Pages](https://github.com/The-Alium/blog/actions/workflows/gh-pages.yml/badge.svg)](https://github.com/The-Alium/blog/actions/workflows/gh-pages.yml)

The site is a multilingual Hugo blog in English, Russian, and Ukrainian. English is the default language. Slugs stay English in every language.

## Content map

- `content/posts/` — reports and announcements, stored as leaf bundles by date.
- `content/authors/` — people, published under `/people/`. Author portraits and social links live in `data/authors/`. A `cover.jpg` at least 1200px wide becomes the banner of the profile; without one, the banner is coloured from the portrait.
- `content/units/` — community units.
- `data/roster.json` — who is in which unit, for all languages at once. It fills the unit pages, the People cards, and profiles. Use `person` for someone with a profile, `name` for someone without. `role` and `work` take a key from `words` to be translated, or any text to be shown as is.
- `content/categories/` — Community Corner vs GMod News.
- `content/tags/` — topical tags such as Maps, Gamemodes, and Project Work.
- `content/series/` — running series such as Garry's Mod updates.

Categories answer whether a post is local community news or wider Garry's Mod news. Tags answer what the post is about.

## Local development

Install [Nix](https://nixos.org/download.html), then:

```bash
nix develop --command hugo server -D
```

Or, if Hugo 0.172.3 is already on `PATH`:

```bash
hugo server -D
python3 tests/test_site_seams.py -v
```

`nix develop` opens a shell with Hugo. Start the server yourself; the shell no longer launches it automatically.

## Icons

We use [Tabler Icons](https://tabler.io/icons), so you can find the icon you need on their website.

To use icons add `tio-` prefix to the icon name. By default, only outlined icons are available.
