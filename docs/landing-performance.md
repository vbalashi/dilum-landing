# Image and loading checks for landing pages and articles

Use this before changing a template, hero, screenshot, illustration, font, theme or shared navigation, and again before handoff. A page can paint its heading quickly while it downloads both themes and every illustration in a long article.

## 1. Capture the starting point

- Identify the deployed revision and the route you are changing. The studio and the [branded product](../README.md#2000nl-public-landing) have separate production bundles. Confirm the candidate contains the live features and media. Check the actual packaged output when a packaging step rewrites URLs or copies assets.
- Save the original first screen and a full-page screenshot. Use a production build, fresh Chrome contexts, disabled HTTP cache and identical analytics settings on both sides. Record the browser, viewport, DPR, network and CPU. Keep test visits out of analytics. Check one repeat visit separately with caching enabled.
- For comparable mobile runs use 390 × 844 CSS px, DPR 3, 150 ms latency, 1.6 Mbps down, 0.75 Mbps up, CPU slowdown 4×. Run at least three cold loads per version, with the same observation window. Record individual results and medians for TTFB, FCP, LCP and CLS. Note the actual LCP element. Check desktop at 1440 px, both themes, the relevant layout breakpoint on either side, and a longer translation or RTL locale where supported.

## 2. Inspect the first screen before scrolling

Open Network with the image filter and capture a Performance trace. Record the request start, priority, finish time and bytes of the visible image. Compare the chosen source, intrinsic dimensions, rendered width × DPR and position. Count all image requests, including pending requests and CSS backgrounds. Check again after scrolling.

The following read-only console snippet lists image elements and completed requests. The Network panel also shows pending transfers and requests made before the current source was selected.

```js
console.table(Array.from(document.images, image => {
  const box = image.getBoundingClientRect()
  const url = image.currentSrc || image.src
  const request = performance.getEntriesByName(url, 'resource').at(-1)
  return {
    url, top: Math.round(box.top), width: Math.round(box.width),
    intrinsic: image.naturalWidth, loading: image.loading,
    bytes: request?.encodedBodySize, endMs: request?.responseEnd
  }
}))
```

- **Hero.** If the hero is the likely LCP element, let the browser discover it early. Avoid lazy loading it by default. Give high priority only to a measured critical image. Check that any preload selects the same resource as the rendered image. If LCP is text, record image readiness separately.
- **Variants.** Verify that a mobile visitor downloads only the visible mobile variant. CSS hiding alone can leave requests active. Check system light/dark, a saved override opposite to the OS, manual switching during load, resize and reload. A media query for the OS alone misses manual overrides. On a wide screen two distinct visible screenshots may be intentional.
- **Below the fold.** Reserve space with the correct width and height or aspect ratio. Prefer native lazy loading for distant images. Chrome may still request nearby images. If lower images compete with the hero, verify that change in the waterfall before adding custom deferral. Exercise fast scroll, deep links, a failed or slow hero and disabled JavaScript so deferred content cannot stay blank.
- **Image quality.** Use responsive candidates and accurate `sizes` where they save bytes. Compare labels, small text, fine lines, cropping, transparency and colour at native scale. Prefer lossless UI screenshots when lossy encoding harms legibility. Keep originals available for regeneration. Check the actual response type, dimensions, status and byte count.
- **Journal.** Inspect the final HTML from [ArticleBody](../src/components/ArticleBody.astro) for both Markdown images and raw HTML figures. The [theme selectors](../src/styles/editorial.css) depend on adjacent images and either `data-theme-image="dark"` or a `-dark.png` suffix. Keep an explicit marker when changing extensions. Verify repeat export, captions, alt text, linked originals and translated pairs.
- **Other resources.** Investigate font swaps, layout shifts, scripts, caching and server latency when the trace implicates them. Check [rendered fonts](local-preview.md) before changing typography. Use long immutable caching only for versioned URLs. Keep HTML, checkout and mutable image paths fresh.

## 3. Decide whether the change is ready

Compare the same pages and scroll positions after fonts and visible images decode. Include slow loads and scroll through the full page. Confirm no new horizontal overflow, broken images, unexpected layout shifts or script errors. Exercise navigation, back, language, theme, catalogue filters, reveal and next card where present. Check destination and guest state without starting training, payments or submissions.

Rerun the relevant [build and content checks](../README.md) with matching environment settings. Stop and investigate if a hidden theme downloads on first load, an image fails to appear, the wrong variant is shown, or timing or layout regresses consistently. Repeat noisy results before drawing conclusions.

Record a short comparison in the review:

| Route, build and profile | LCP element and median | TTFB / FCP / CLS | Visible image ready | Image requests and bytes before scroll | Visual and interaction checks |
|---|---|---|---|---|---|
| Before | | | | | |
| After | | | | | |

Keep lab medians separate from [field data](https://web.dev/articles/vitals) at the 75th percentile. A cold-load test does not measure real-user INP. Report unavailable sources. After an authorized release, verify the revision, repeat the same checks on the target domain and retain the rollback reference.
