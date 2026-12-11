# SEO audit, measurement and regression

## Run an audit

1. **Scope:** goal, pages, market, what changed recently, what data is available. State the limits: a code review cannot show rankings, traffic, indexing or Business Profile status.
2. **Inventory** public routes with intent, status, canonical, robots, title, `<h1>`, inbound links and conversion path.
3. **Check** in order, loading the matching reference: indexability → intent and content → local → internal links → conversion and tracking → performance → structured data → AI search.
4. **Verify** against rendered output or data. Try to disprove each finding: is it intentional, or already handled elsewhere?
5. **Prioritize**, merge findings with one root cause, and cut trivia.

Read-only: an audit does not include fixing.

## Report

Open with a short summary: overall state, the top three actions, what could not be assessed. Then three separate sections.

### 1. Verified problems

| Field                    | Content                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| **Finding**              | What is wrong, in one sentence                                   |
| **Evidence**             | `file:line`, URL, rendered output or data with date range        |
| **Business impact**      | Effect on visibility, visitors or enquiries, and the mechanism   |
| **Severity**             | Critical, High, Medium or Low                                    |
| **Recommended solution** | Specific change, and how to verify it                            |
| **Estimated effort**     | S (under 2 h), M (up to 2 days) or L (more), plus any dependency |
| **Confidence**           | High, Medium or Low, and why                                     |
| **Source**               | Primary documentation, with evidence label                       |

### 2. Assumptions and hypotheses

Plausible but unproven. Same fields, plus the test that would settle it.

### 3. Needs more data

The question, the data needed, who can supply it, and which decision it would change.

Also list what is working and should be left alone.

### Severity

- **Critical:** key pages cannot be indexed or enquiries cannot be made; or manual-action risk
- **High:** materially limits important pages or conversions
- **Medium:** real but limited
- **Low:** polish

Severity is harm if left alone; confidence is certainty. Keep them apart. Do not make up an overall score. Quantify impact only from data, and never forecast rankings.

## Measurement

| Question          | Source                                                 |
| ----------------- | ------------------------------------------------------ |
| Is it indexed?    | Search Console: Page indexing, URL Inspection          |
| Are we visible?   | Impressions by query and page, split brand / non-brand |
| Do people click?  | CTR at similar positions, comparable queries           |
| Is local working? | Business Profile: calls, directions, bookings          |
| Does it pay?      | Completed enquiries from organic, and their quality    |

Business metric first. Average position is a blend and easily misread. Compare like periods (year on year if seasonal), expect noise at low volume, and remember Search Console hides rare queries. Record a baseline and date for each change; expect weeks to months.

## Traffic drop

Work through in order; do not guess at algorithm updates.

1. **Real?** Tracking, consent banner, reporting delay, season
2. **What fell?** Clicks, impressions or position; which pages, queries, devices; brand or not
3. **Us?** Match the date to deployments, URL, robots, canonical or content changes
4. **Manual action or security issue** in Search Console
5. **Search results changed?** New features, AI answers, intent, competitors
6. **Confirmed Google update** on the [status dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history). Timing alone is not proof

## Regression checks

Run when changing routes, layouts, metadata, rendering, redirects, middleware/proxy or shared components. Compare before and after:

- [ ] Status codes and redirects; removed URLs redirect to equivalents
- [ ] Title, description and canonical are present, unique and correct
- [ ] No accidental `noindex` or robots block in production; previews still blocked
- [ ] Sitemap has exactly the intended URLs
- [ ] Main content, `<h1>` and internal links are in the initial HTML
- [ ] JSON-LD parses and matches visible content
- [ ] `lang` and any `hreflang` are right
- [ ] Performance: no new heavy scripts, layout shift or uncached rendering
- [ ] Enquiry or booking path works on mobile and is still tracked

Suggest automated tests for the few failures that would really hurt (indexability, canonicals, sitemap) using the project's existing tools. New dependencies need approval.

## Sources

- [Search Console help](https://support.google.com/webmasters)
- [Debugging traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [Search Essentials](https://developers.google.com/search/docs/essentials)
