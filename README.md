# #138 Video Downloader Demo — Intermediate

A clearly labelled **demo** of a video-downloader interface. It does **not** download videos from YouTube or any website, and it makes zero network requests.

## Features
- Paste a URL: it is validated locally (must be a real-looking http/https URL with a domain) with clear error messages for invalid input
- Simulated analysis: site name is read from the URL you typed; duration/size/title are invented locally from a hash of the URL and labelled "simulated" everywhere
- Quality picker and a simulated download progress bar with cancel; on completion it plainly states that no file was downloaded and why
- One real function: pick a video/file you already have on your device and re-save a copy under a new name (fully local, never uploaded)
- Activity history stored in `localStorage`, with an empty state and a clear-history button

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no dependencies).

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, inline SVG logo, `localStorage` only. No fetch/XHR anywhere.

## Honest limits
- **It cannot download from YouTube or any site.** A standalone browser page cannot fetch another site's video (cross-origin restrictions, and platform terms prohibit it); tools that do this run server-side or as native apps.
- All metadata and progress are simulated. The only real file operation is re-saving a local file you selected yourself.

Built by MITHAIGHAR TOUFIQ
