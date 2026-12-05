# William Zhang's website

A small Jekyll portfolio deployed to GitHub Pages. The homepage lives in `_pages/about.html`, with styles and local icons in `assets/portfolio/`. Project pages and published writing retain their existing URLs.

## Run locally

Install Ruby and Bundler, then run:

```sh
bundle install
bundle exec jekyll serve
```

Open the address printed by Jekyll. The `main` or `master` branch is built and deployed by `.github/workflows/deploy.yml`.

## Writing

Posts are unpublished by default in `_config.yml`. To publish a finished post, set `published: true` in its front matter and add it to the homepage writing section. Unfinished posts remain in `_posts` with `published: false`; do not use `--unpublished` for a production build.

## Icon credits

The NVIDIA, Ford, Trend Micro and GitHub SVGs are from [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0). The Cerebras SVG is from [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT). The Together AI mark is from its [official brand assets](https://www.together.ai/brand). Brand names and marks belong to their respective owners.
