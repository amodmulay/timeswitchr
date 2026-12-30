import HomeContainer from '@/components/HomeContainer';
import { constructMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = constructMetadata();

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'TimeSwitchr',
    'url': SITE_URL,
    'potentialAction': {
      '@type': 'SearchAction',
      'target': `${SITE_URL}/{search_term_string}`,
      'query-input': 'required name=search_term_string'
    },
    'description': 'Fast, minimalist time zone converter.'
  };

  const orgData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'TimeSwitchr',
    'url': SITE_URL,
    'logo': `${SITE_URL}/opengraph-image`,
  };

  return (
    <>
      <HomeContainer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgData) }}
      />
    </>
  );
}
