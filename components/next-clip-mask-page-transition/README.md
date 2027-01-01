# Clip-Mask Page Transition

The next page opens from a thin slit to the full frame.

![Clip-Mask Page Transition demo](../../assets/gifs/next-clip-mask-page-transition.gif)

**Fix applied:** `src/app/template.jsx` imports `unstable_ViewTransition`, the name Next.js 15.5.4 exports. With the original import every route returned a 500.

## Run

```bash
npm install
npm run dev
```

Based on tutorials by [Codegrid](https://www.youtube.com/@codegrid).
