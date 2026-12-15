![Showcase Card](/public/static/homepage.png) 

This is my super minimal blogging website, built with the [astro-erudite](https://github.com/jktrn/astro-erudite.git) by [enscribe](https://enscribe.dev/).

Currently, I'm only using this for blogging; however, with the beauty of this template, I might expand as life goes on. Feel free to quote my work or use any of the styling changes I've made.

## Deployment

Make changes on `develop` and merge them into `main` through a pull request.
Production deployments are triggered from `main`.

## Music collections

The permanent `/m` route renders the collection configured in `src/data/music.ts`.
Set each track's `url` to its listening link; tracks without a URL are shown as
unavailable. Edit or reorder the track entries there without changing the
component. To create another collection, add data using the `MusicCollection`
type and render `src/components/MusicCollection.astro` from a new page.
