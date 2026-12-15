# Lightvity

Marko Bokan’s CGI portfolio. The existing React and Vite project builds two static pages, `/` and `/medical/`. Project links use URL fragments so GitHub Pages can open them without a rewrite rule.

## Local review

Run these commands in the repository root. The initial install is only needed after cloning or changing the lockfile.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4176 --strictPort
```

Open [the local preview](http://127.0.0.1:4176/). For live editing, run `npm run dev`. Neither of these preview commands publishes anything.

## Updating the collection

- Edit `src/gallery.js` to set the index order, image descriptions, project groupings and featured sequence. Keep IDs stable to preserve shared links.
- Use one entry per project with its stills and clips in viewing order. The motion filter automatically includes entries with video and opens their clips directly.
- Files in `public/gallery/` use WebP for stills and thumbnails and MP4 for films. Each loop has a matching WebP poster. The two original Androgyne views are paired for landscape and portrait. Update the landscape preload link in `index.html` if changing the opening project.
- The medical film, stills, captions, and credits are defined in `src/medical/projects.js`. The medical index cover uses the film poster.
- Header, artist statement, email and social links are in `src/layout.jsx`. DM Sans and Instrument Serif are self-hosted with their licenses in `public/fonts/`.

## Release checks

Verify the static build at both URLs, all five filters, the thumbnail controls, keyboard and touch navigation, media playback and focus return. Check `dist/CNAME` still contains `lightvity.com`. The existing Pages source is the root of `gh-pages`. The deploy script publishes to that branch and is separate from local review.

## Design references

[Mir](https://www.mir.no/) and [Beauty & The Bit](https://beautyandthebit.com/) informed the project selection and pacing. [Norm Architects](https://normcph.com/), [ManvsMachine](https://mvsm.com/work) and [Capezzone Architecture on Awwwards](https://www.awwwards.com/sites/capezzone-architecture) informed the restrained navigation, image scale and typography. All portfolio media comes from Lightvity.
