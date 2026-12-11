# AI search (GEO/AEO)

Visibility in AI Overviews, AI Mode, Copilot, ChatGPT and similar rests mostly on ordinary SEO: be crawlable, indexed, clear and trusted. Most "GEO" tactics are untested. This area changes fast, so check live documentation before advising.

## What is known

Checked December 2026 unless marked.

| Claim                                                                              | Status                                    |
| ---------------------------------------------------------------------------------- | ----------------------------------------- |
| Google AI features need a page that is indexed and snippet-eligible                | Confirmed                                 |
| The site must be included in generative AI features via its Search Console control | Confirmed; check the setting              |
| Spam policies cover generative AI responses                                        | Confirmed                                 |
| llms.txt helps in Google Search                                                    | Unsupported: Google does not use it       |
| Special AI schema is needed                                                        | Unsupported: Google says no               |
| Content must be "chunked", or kept to an ideal length                              | Unsupported: Google says no               |
| Clear, specific, original, well-evidenced passages are quoted more                 | Hypothesis; good writing regardless       |
| Mentions on reputable sites raise AI visibility                                    | Hypothesis                                |
| Bing indexing matters for Copilot and some other assistants                        | Established; verify in Bing documentation |

Keep an existing llms.txt if it is accurate and cheap to maintain. Do not build one expecting results.

## What to do

1. Fix crawling, indexing and rendering. Some AI crawlers do not run JavaScript, so keep key content in the initial HTML.
2. Answer real customer questions directly, with specifics only this business can give. Do not mass-produce a page per question variant.
3. Make the entity unambiguous: consistent name, location, services and people across site, profiles and registers.
4. Earn independent mentions and reviews legitimately.
5. Keep facts current; assistants repeat stale prices and hours.

## Crawler controls

This is a **business decision**: lay out the trade-off and let the owner choose. Never change it as a side effect. Confirm tokens in each vendor's documentation.

- **Search/retrieval bots** (such as `OAI-SearchBot`): blocking can remove the site from that assistant's citations.
- **Training bots** (such as `GPTBot`): blocking limits training use.
- **`Google-Extended`:** governs Gemini training and grounding, not Google Search. It does not opt out of AI Overviews.
- **`nosnippet`, `data-nosnippet`, `max-snippet`:** limit use in Google's AI features **and** ordinary snippets.

robots.txt is voluntary. Also check whether a CDN or firewall silently blocks bots.

## Measurement

- Search Console's generative AI performance report, where available
- Bing Webmaster Tools for AI citation data, where available
- Referrals from assistants in analytics. Undercounted: many answers lead to no click
- A fixed set of customer questions, checked occasionally. Answers vary by run, user and place, so treat as anecdote, record the date, and never report as a ranking

Judge by branded search, enquiries and "how did you find us?". Do not sell "AI rankings".

## Reject

Hidden prompts or text aimed at models, fabricated statistics or quotes, self-serving "best of" lists, mass FAQ pages, paid fake mentions, and cloaking for AI bots.

## Sources

- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
