[Português](README.md) · **English**

# Devplayer

A visual clone of the Spotify home page, built with HTML, CSS and plain JavaScript to practice layout and DOM manipulation. The interface is in Portuguese.

**Live:** [eubastosdev.github.io/dev_spotify](https://eubastosdev.github.io/dev_spotify/)

## What is on the page

- Top bar with search, links and account buttons
- Sidebar with library, playlists and podcasts
- Popular artist and album grids, rendered with JavaScript
- Fixed Premium banner

It is the interface only: the search, links and buttons are for show, and no music is played.

## Tech stack

HTML5 · CSS3 (Grid and Flexbox) · JavaScript · Font Awesome · Google Fonts

## Getting started

There is nothing to install. Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/eubastosdev/dev_spotify.git
```

The icons and font come from external services, so they need an internet connection.

## Project structure

```text
index.html          Page structure
css/style.css       Styles
scripts/script.js   Data and card rendering
assets/img/         Artist photos and album covers
```

## Adding an artist or album

Put the image in `assets/img/` and add an item to `artistsData` or `albumsData` in `scripts/script.js`:

```js
{ name: "Artist name", image: "./assets/img/artist-name.webp" }
```

The card shows up in the grid automatically, with the image's alternative text already filled in.

## Next steps

- [ ] Adapt the page to phones (the layout is currently designed for large screens)
- [ ] Make the search filter the cards

## Disclaimer

This is a study project with no affiliation with Spotify. The brand, photos and covers belong to their respective owners.

## Author

**Luiz** · [GitHub](https://github.com/eubastosdev) · [LinkedIn](https://www.linkedin.com/in/luiz-pereira-3803a4335)
