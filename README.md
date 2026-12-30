# Trust Me Bro (카더라 통신)

**Live: https://trustmebro.forum**

A parody newspaper where **anyone can post sourceless "news."** No sign-up, no
sources, no fact-checking. Laid out after 중앙일보 (JoongAng Ilbo): centered
masthead, category GNB, a big lead story, a thumbnail card list, and a live
ranking box. Mobile first.

- **Stack:** one Cloudflare Worker (HTML + JSON API) on free tier, Cloudflare **D1** (free SQLite), **R2** for images.
- **Anyone writes.** Just open it and type. Body must be at least **100 characters** (spam guard).
- **Reddit-style hot ranking.** Votes on a log10 scale (first 10 = +1, next 90 = +1, next 900 = +1 ...),
  each comment worth 2 votes, and every 45,000s a later story starts one point higher.
  The score is only recomputed when a vote or comment lands, never for the whole table.
- **Language pages.** A post is auto-filed by its dominant script into the 한국어 / EN / RU
  edition; the top toggle switches both the edition and the content shown.
- **Region.** The poster's Cloudflare country is stored; "우리 동네" filters the list to the
  reader's own country.
- **AI polish (optional).** If an `OPENAI_API_KEY` secret is set, a writer can have a rough
  draft rewritten into clean straight-news copy. Without the key the feature just turns off.
- **Share cards.** Image-less articles get an auto-rendered newspaper-style Open Graph image
  (workers-og + photon), so a shared link previews as a real-looking front page.
- **Retention.** A daily cron prunes articles older than 30 days that never caught on
  (net votes < 3 and comments < 3), to keep the free D1 small.

## Run locally

```bash
npm install
npm run db:init:local      # create tables in the local D1
npm run dev                # http://localhost:8787  (auto-seeds sample rumors)
```

## Deploy (free)

```bash
npx wrangler login
npm run db:create                      # copy the printed database_id into wrangler.jsonc
npm run db:init                        # create tables on the remote D1
npx wrangler r2 bucket create kadera-img
npx wrangler secret put OPENAI_API_KEY # optional, only for the AI polish feature
npm run deploy
```

## Layout

```
src/
  index.js    router + JSON API + seed + daily prune + AI polish
  views.js    HTML (masthead, GNB, lead, cards, ranking, article, write)
  style.js    CSS served at /app.css
  i18n.js     languages, category labels, UI strings, script detection
  util.js     escaping, the hot-score formula, time, hashing
  seed.js     sample rumors (inserted once if the DB is empty)
  favicon.js  inline SVG favicon
  ogcard.js   newspaper-style Open Graph share card layout
  ogimage.js  OG image rendering helpers
schema.sql    D1 tables: articles, comments, votes
```

## License

MIT. See [LICENSE](LICENSE). A parody site, anyone can write.
