# Devplayer - Spotify

A Spotify-inspired interface clone built with HTML, CSS, and vanilla JavaScript. The project includes a top bar, a sidebar library, artist and album grids, and a promotional banner.

## Features

- Spotify-inspired interface
- Top bar with search and navigation
- Sidebar with library, playlists, and podcasts
- Dynamically rendered popular artists
- Dynamically rendered popular albums
- Fixed Premium promotion banner
- Local images and Font Awesome icons

## Technologies

- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts

## Project structure

```text
dev_spotify/
|-- index.html
|-- assets/
|   `-- img/
|       |-- artist-*.webp
|       `-- album-*.webp
|-- css/
|   `-- style.css
|-- scripts/
|   `-- script.js
|-- README.md
`-- README.en.md
```

## Getting started

The project does not require dependency installation or a build process.

### Option 1: Open directly

Open `index.html` in a web browser.

### Option 2: Run a local server

From the project root, start an HTTP server. For example, using Python:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Customization

The data displayed in the grids is defined in `scripts/script.js`.

- Artists: edit the `artistsData` array
- Albums: edit the `albumsData` array
- Styles: edit `css/style.css`
- Page structure: edit `index.html`

Images can be added to `assets/img/` and referenced through the corresponding paths in JavaScript.

## Notes

- This project is a static interface and does not use the official Spotify API.
- Buttons and links are representative and do not perform authentication, search, playback, or registration actions.
- The project loads Google Fonts and Font Awesome through CDNs, so an internet connection is required for those resources.
