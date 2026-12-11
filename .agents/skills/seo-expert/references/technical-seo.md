# Technical SEO

Read the project's `SEO.md` for what is implemented. For Next.js, check the installed version's docs first (`node_modules/next/dist/docs/` when present); APIs differ between versions.

## Diagnose in order

A page must pass each stage before the next matters.

1. **Discoverable:** linked with a real `<a href>` from an indexed page; in the sitemap
2. **Crawlable:** not blocked in robots.txt, returns 200, no login, firewall or bot challenge
3. **Rendered:** main content, links and metadata present in the HTML Google sees
4. **Indexable:** no `noindex`, canonical points to itself, not a soft 404 or duplicate
5. **Indexed:** confirmed in URL Inspection. A `site:` search is only a rough hint
6. **Performing:** now it is a relevance, competition or snippet question

Pages that pass 1–4 but stay "Crawled/Discovered – currently not indexed" usually have a value, duplication or internal-link problem, not a technical one.

## Indexing controls

| Goal                          | Use                                       | Not                                       |
| ----------------------------- | ----------------------------------------- | ----------------------------------------- |
| Keep a page out of results    | `noindex` (meta or `X-Robots-Tag`)        | robots.txt: blocked URLs can still appear |
| Save crawling of useless URLs | robots.txt                                | `noindex`: it must be crawled to be seen  |
| Merge duplicates              | 301/308, or `rel=canonical`               | `noindex` or robots.txt                   |
| Protect private content       | Authentication                            | Any robots directive                      |
| Remove permanently            | 404/410, or redirect to a true equivalent | Redirecting everything to the homepage    |

- Never combine a robots.txt block with `noindex` on one URL: the crawler cannot see the `noindex`. (Confirmed)
- Canonical is a hint. Redirects, internal links, sitemap and canonical should all agree on one absolute URL.
- Check that preview and staging are not indexable, and that production did not inherit their rules.

## URLs and redirects

- Keep working URLs. A nicer slug rarely justifies a migration.
- When a URL changes: permanent redirect straight to the closest equivalent, update internal links, canonicals, sitemap, structured data and external profiles. Keep redirects at least a year. Avoid chains.
- Choose one host, protocol, case and trailing-slash form.
- `hreflang` only when there are genuine language or regional versions. A single-language site needs a correct `<html lang>`, nothing more.

## Metadata

- **Title:** unique, describes the page, main term early. Google may rewrite it. There is no fixed character limit; display is cut by width.
- **Description:** not a ranking factor. Write it to earn the click. Google often substitutes page text.
- **Keywords meta tag:** ignored by Google.
- Open Graph affects sharing, not ranking.

## Sitemap

Include only canonical, indexable, 200 URLs. Google ignores `priority` and `changefreq`, and uses `lastmod` only when consistently accurate. A date tied to one file can miss changes in content stored elsewhere; shallow CI clones can also make git-derived dates wrong.

## Next.js App Router

- Export `metadata` or `generateMetadata` from server `page`/`layout` files. Child objects such as `openGraph` **replace** the parent's; they do not deep-merge.
- Set `metadataBase`. Do not put a canonical in the root layout: pages without their own inherit it.
- `generateMetadata` can stream tags into `<body>` for browsers and JavaScript-capable bots; HTML-limited bots get them in `<head>`. Not a defect by itself.
- Prerendering gives the most robust HTML and TTFB. `cookies()`, `headers()` or `searchParams` in a layout make the routes below dynamic, so know the reason (a CSP nonce is a common one) and its cost.
- Client Components are still server-rendered at first load. The risk is content that appears only after an effect, a fetch or a click.
- Collapsed content (accordion, tab) is fine if it is in the initial HTML.
- Use `notFound()` for missing content and permanent redirects for moves. Check actual status codes: once streaming starts, a 404 may be sent as 200 with `noindex`.
- Use `next/link` with real `href`s, `next/image` with accurate `sizes`, `next/font`.

## Semantic HTML and accessibility

Descriptive headings, landmarks, link text and alt text help users and help engines parse a page. Accessibility is worth doing for people and legal duties; it is not a confirmed ranking factor. Multiple `<h1>`s are not penalized, though one clear `<h1>` is good practice. Decorative images get `alt=""`.

## Core Web Vitals

Good at the 75th percentile, mobile and desktop separately: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.

- Core Web Vitals are used by ranking systems (Confirmed), but relevance comes first. Treat as high priority only when field data is poor or conversions suffer.
- Field data (CrUX, Search Console) decides; Lighthouse only helps diagnose. A Lighthouse SEO score of 100 says little.
- Low-traffic sites may have no field data. Say so.
- **LCP:** find the element; make it discoverable in HTML, do not lazy-load it, load it at high priority, reduce TTFB and image weight.
- **INP:** less client JavaScript and third-party script; break up long tasks. Check tag managers, consent banners and embeds first.
- **CLS:** reserve space for images, iframes, fonts and banners.

## Verify

Check rendered output, not source: production build, then status, headers, `<title>`, canonical, robots, `<h1>`, body text and JSON-LD for each affected page type.

## Sources

- [Google: crawling and indexing](https://developers.google.com/search/docs/crawling-indexing)
- [Google: block indexing](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google: page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
- [Next.js: generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
