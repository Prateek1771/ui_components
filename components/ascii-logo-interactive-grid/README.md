# Interactive ASCII Logo

A logo drawn in ASCII cells that scatter and scramble around the cursor.

![Interactive ASCII Logo demo](../../assets/gifs/ascii-logo-interactive-grid.gif)

**Fix applied:** the scramble timer redrew the whole canvas once per character, which brought the page to a crawl. It now leaves drawing to the animation loop.

## Run

```bash
npm install
npm run dev
```

Based on tutorials by [Codegrid](https://www.youtube.com/@codegrid).
