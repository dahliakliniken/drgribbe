import type { MetadataRoute } from 'next'

import { canonicalUrl, isPreviewDeployment } from '@/app/config/site'

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/'
      }
    }
  }

  // Do not disallow NOINDEX_PATHS: crawlers must reach them to see the noindex
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${canonicalUrl()}/sitemap.xml`
  }
}
