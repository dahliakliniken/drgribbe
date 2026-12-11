# Structured data

Markup can make a page **eligible** for a rich result and help engines understand it. It is not a general ranking boost and never guarantees display.

## Should this markup exist?

Add or keep it when at least one is true:

1. It qualifies for a rich result **currently** in [Google's search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery). Check the live list
2. It clarifies who the business is (organization, location, people)
3. Another named consumer uses it

And all are true: it is visible on that page, it is accurate, it will be maintained. Otherwise leave it out. Valid Schema.org is not the same as supported by Google; "harmless" markup still costs upkeep.

## Common types

Status checked December 2026.

| Type                                            | Google rich result      | Guidance                                                               |
| ----------------------------------------------- | ----------------------- | ---------------------------------------------------------------------- |
| `Organization`                                  | Yes                     | Once, usually home page. Logo, URL, contact, `sameAs` to real profiles |
| `LocalBusiness` and subtypes                    | Yes                     | Most specific true subtype. Needs `name` and `address`                 |
| `BreadcrumbList`                                | Yes                     | Match visible hierarchy                                                |
| `Article`                                       | Yes                     | Real articles with real author and dates                               |
| `Product`, `Event`, `JobPosting`, `VideoObject` | Yes                     | Only for exactly that content                                          |
| `Review`, `AggregateRating`                     | Limited                 | Not for your own business; see below                                   |
| `FAQPage`                                       | **No, ended May 2026**  | Do not add for Google. Existing markup is harmless                     |
| `HowTo`                                         | No                      | Do not add                                                             |
| `WebSite` + `SearchAction`                      | No sitelinks search box | `WebSite` still supports the site name                                 |
| `Service`, medical types, `Quotation`           | No                      | Optional semantics only; low priority                                  |

## Local business details

- Recommended when true and visible: `telephone`, `url`, `geo` (5+ decimals), `openingHoursSpecification`, `priceRange`, `image`.
- Service-area business with a hidden address: do not publish the private address. Use `Organization` with `areaServed` if `LocalBusiness` requirements cannot be met truthfully.
- `areaServed` must reflect real coverage; it does not raise local ranking.

## Reviews

If the business controls reviews about itself on its own site, `LocalBusiness` and `Organization` pages are **ineligible** for stars. That includes embedded third-party widgets. Do not copy ratings from Google or elsewhere into markup, or disguise reviews as another type to win stars.

## Implementation

- JSON-LD, server-rendered, in the initial HTML. Serialize safely (escape `<`).
- One stable absolute `@id` per entity, referenced across pages. Descriptions sharing an `@id` must not contradict each other.
- Build from the same data as the visible page so they cannot drift.
- Omit unknown properties; never fill them in by guess.
- Stable, crawlable image URLs.

## Validate

1. JSON parses in rendered HTML, `@id`s are consistent, every value is visible or verifiable
2. Rich Results Test for eligibility; Schema Markup Validator for vocabulary. Both send a URL or code to an outside service: use public URLs only, with approval
3. Search Console enhancement reports after deployment

Fix errors on supported types. Warnings about optional fields are not defects.

## Sources

- [General guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Local business](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Review snippets](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- [Documentation updates](https://developers.google.com/search/updates)
