# Hama bead pattern

Turn any picture into a Hama bead pattern, in colours Hama actually sells.

[![Open in your browser](https://img.shields.io/badge/Open_in_your_browser-0b5fd0?style=for-the-badge)](https://henrik-nymh.github.io/hama-bead-pattern-toolkit/)
[![Download ZIP](https://img.shields.io/badge/Download-ZIP-e3262f?style=for-the-badge&logo=github)](https://github.com/Henrik-Nymh/hama-bead-pattern-toolkit/archive/refs/heads/main.zip)

**Use it online:** https://henrik-nymh.github.io/hama-bead-pattern-toolkit/ — nothing to install.
Your pictures never leave your device: they are converted in the browser and only remembered
in that browser.

**Download** it to run it on your own computer and open the saved pictures from phones and
tablets on your Wi-Fi: unzip and double-click `start-windows.bat` (Windows) or
`start-mac-linux.command` (macOS). Needs [Python 3](https://www.python.org/downloads/), see
[Getting started](#getting-started).

![The tool with the example picture: the pattern split over four boards, and the beads you need per colour](docs/overview.png)

- **Upload a picture** and get it as beads in the Hama Midi, Mini or Maxi palette.
- **Pixel art is kept 1:1:** sprites are recognised (also when scaled up) and get one bead per
  pixel; only the colours are matched to Hama's.
- **Crop and cut out:** crop the picture, or draw a rough line around a figure and it snaps to
  the figure by itself, so the pattern covers just that figure. Zoom in for the fine details.
- **Outline:** a ring of 1 or 2 beads in any colour around the figure.
- **Switch off colours** you don't have or can't buy; the pattern only uses the rest.
- **Shopping list:** beads per colour (and bags of 1000) for the whole pattern or one board.
- **Finished size** in cm, and **how many pegboards** you need, with the pattern laid out on them.
- **Viewer** with lossless zoom: tap a colour to outline it and see how many beads each straight
  side of the outline is, or the runs per row or column. Full-screen mode for a phone or tablet
  next to the pegboard.
- **Photo check:** take a photo of the board in progress, mark the four corners, and the tool
  points out beads that look wrong or are missing.
- **Local network:** run it on your computer, and phones and tablets on the same Wi-Fi can open
  the saved pictures (scan a QR code). Changes sync between the devices.

### One board at a time, and help with counting

Tap a board to zoom to it: the bead list then shows only what that board needs. Tap a bead to
outline its colour; each straight side of the outline is labelled with how many beads it runs
before it turns, so you can count along the edge while you place the beads.

![Board A1 selected: the bead list shows only A1, and the white cloud is outlined with the length of each side](docs/one-board.png)

<img src="docs/phone.png" alt="Full-screen viewer on a phone" width="260" align="right">

On a phone or tablet next to the pegboard, the full-screen button shows only the pattern.
Pinch to zoom; the rulers count rows and columns on each board.

<br clear="right">

No build step and no dependencies: plain HTML/JS in the browser and a small Python server using
only the standard library.

## Getting started

You need [Python 3.8+](https://www.python.org/downloads/). On Windows, tick
**"Add python.exe to PATH"** when installing.

1. [Download the ZIP](https://github.com/Henrik-Nymh/hama-bead-pattern-toolkit/archive/refs/heads/main.zip)
   and unzip it (don't run it from inside the ZIP), or `git clone` the repository.
2. Start the server:
   - **Windows:** double-click `start-windows.bat`
   - **macOS / Linux:** double-click `start-mac-linux.command`, or run `python3 server.py`
3. The tool opens in your browser. The window shows the address for phones and tablets, for
   example `http://192.168.1.23:8080/`. You can also scan the QR code under **Saved pictures**.

The first time, Windows asks whether Python may use the network. Allow it for **private**
networks. If your home Wi-Fi is set as a *public* network in Windows, phones can't connect.

Pictures and their settings are saved in the `data/` folder next to `server.py`. Deleted
pictures are moved to `data/.trash/`.

Server options: `--port 8080` (tries the next ports if it is busy), `--data DIR`,
`--host 127.0.0.1` (this computer only), `--no-browser`.

Without the server (the online version, or `index.html` opened directly) everything works, but
pictures are only remembered in that browser and can't be opened from other devices.

> **Note:** there is no login. Anyone on the same network can open and change the saved
> pictures. Only run the server on a network you trust.

## How to use it

- **Picture tab:** bead type, size in beads (or "1/2/3/4 boards wide"), drawing or photo mode,
  number of colours, dithering, background removal and brightness/contrast/saturation.
  *Drawing / pixel art* takes the most common colour in each cell (sharp edges); *Photo* takes
  the average (soft transitions).
- **Crop / cut out** (under the picture): *Crop* drags a frame. *Draw around* keeps only what
  is inside your line; with *Snap to figure* on, a rough line shrinks to the figure by itself
  (the colours along the line count as background, so a sky and a lawn both go, but not across
  a sharp edge). *Remove background* clears the colour along the edge, and *Remove area* clears
  the area you tap. *Tolerance* sets how different a colour may be and still be removed. Zoom
  with the scroll wheel, the + and − buttons or two fingers; move with the right mouse button,
  space + drag or two fingers. The pattern then covers only what is left; pixel art keeps one
  bead per pixel.
- **Outline** (Picture tab): a ring of beads around the figure, with the diagonals filled so it
  holds together when ironed. It makes the pattern wider and taller; the "boards wide" buttons
  leave room for it.
- **Colours tab:** switch colours on and off one by one or by group. "Only used" keeps just the
  colours the current pattern uses.
- **Boards tab:** board size (Midi large 29 × 29 or small 14 × 14, or a custom size). Tap a
  board to zoom to it and see the beads that board needs. Boards are named A1, A2, B1 … and the
  rulers along the pattern count rows and columns on each board.
- **Check photo tab:** choose the board, take a photo straight from above, drag the four markers
  to the corner beads (1 at the top left, then clockwise) and press **Find mistakes**. The order
  of the corners and a mirrored photo (an ironed piece seen from the back) don't matter.
- **Viewer:** scroll or pinch to zoom, drag to pan, double-click to zoom in, keys `+ - 0`,
  arrows and `F` for full screen. **Download PNG** exports the pattern with colour numbers and a
  legend.

## How it works

- Colour matching uses CIEDE2000 in Lab space, with optional Floyd–Steinberg dithering.
- The viewer draws beads as vectors at the current zoom, so zooming never blurs.
- The photo check fits a homography from the four corners, samples a ring around each bead hole,
  fits a robust colour correction against the expected colours, and tries all 8 rotations and
  mirrorings.
- The server (`server.py`) stores each picture as `data/<id>/` with the image, `meta.json`
  (name, settings, stats) and a thumbnail. Devices poll every 4 seconds; the last change wins.
  API: `GET /api/info`, `GET|POST /api/projects`, `GET|PUT|DELETE /api/projects/<id>`,
  `GET /api/projects/<id>/image`, `GET /api/projects/<id>/thumb`.

Tests:

```bash
node --test test/*.test.js                            # logic (Node 18+)
python3 -m unittest discover -s test -p 'test_*.py'   # server API
```

## Notes

- Colour values come from [maxcleme/beadcolors](https://github.com/maxcleme/beadcolors) (MIT).
  Screen colours are approximate; check against real beads.
- Board sizes: Midi large square = 29 × 29 pegs, small square = 14 × 14. The Mini (57 × 57) and
  Maxi (8 × 8) presets are less certain; you can type in a custom size.
- Size in cm = beads × peg pitch (Midi 5 mm, Mini 2.5 mm, Maxi 10 mm). Ironing shrinks it a little.
- Not affiliated with or endorsed by Hama / Malte Haaning Plastic A/S. "Hama" is their trademark
  and is used here only to describe which beads the tool is for.

## License

MIT, see [LICENSE](LICENSE).
