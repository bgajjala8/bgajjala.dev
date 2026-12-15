![Showcase Card](/public/static/homepage.png) 

This is my super minimal blogging website, built with the [astro-erudite](https://github.com/jktrn/astro-erudite.git) by [enscribe](https://enscribe.dev/).

Currently, I'm only using this for blogging; however, with the beauty of this template, I might expand as life goes on. Feel free to quote my work or use any of the styling changes I've made.

## Deployment

Make changes on `develop` and merge them into `main` through a pull request.
Production deployments are triggered from `main`.

## Music collections

The permanent `/m` route renders the collection configured in `src/data/music.ts`.
Add listening links as `{ url: 'https://...' }` entries in each track's `songs`
array. A tap chooses one at random; without JavaScript, the first song is used.
Tracks with no songs are shown as unavailable. Edit or reorder tracks without
changing the component. To create another collection, add data using the
`MusicCollection` type and render `src/components/MusicCollection.astro` from
a new page.
