# Fotogram

A small photo gallery: a responsive grid of images that opens in a full-size dialog with previous/next navigation.

Fotogram was created as a project during the training at the Developer Akademie and serves educational and demonstration purposes only.

## Live

https://fotogram.wilhelm-global.com

## Technologies

- HTML5
- CSS3 (responsive, locally hosted fonts)
- Vanilla JavaScript (no framework, no build step)
- Hosting: Cloudflare Workers (static assets), deployed by Cloudflare Workers Builds from the `main` branch

## Run locally

```bash
git clone https://github.com/viktor-wilhelm/Fotogram.git
cd Fotogram
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Author

Viktor Wilhelm
