import { SITE_URL, SOCIAL_LINKS } from '@/lib/constants'

type PersonSchemaProps = {
  locale: string
}

export function PersonSchema({ locale }: PersonSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Maxime Mansiet',
    url: `${SITE_URL}/${locale}/`,
    jobTitle: 'Lead Software Engineer & Researcher',
    email: SOCIAL_LINKS.email.replace('mailto:', ''),
    worksFor: [
      { '@type': 'Organization', name: '2060.io', url: 'https://2060.io' },
      { '@type': 'Organization', name: 'Verana', url: 'https://verana.io' },
      { '@type': 'Organization', name: 'CiteMe', url: 'https://citeme.io' },
      { '@type': 'Organization', name: 'Klyx', url: 'https://klyx.fr' },
      { '@type': 'Organization', name: 'Euthyne', url: 'https://euthyne.com' },
      { '@type': 'Organization', name: 'Hop Hop Immo', url: 'https://www.hophopimmo.com' },
    ],
    knowsAbout: [
      'Self-Sovereign Identity',
      'Decentralized Identity',
      'Verifiable Credentials',
      'Trust Registries',
      'DIDComm',
      'OpenID for Verifiable Presentations',
      'AI Agent Identity',
      'Trust Registry Query Protocol',
      'Wallet Interoperability',
      'Generative Engine Optimization',
      'AI Agent Accountability',
    ],
    memberOf: [
      { '@type': 'Organization', name: 'Verana Foundation', url: 'https://verana.io' },
      { '@type': 'Organization', name: 'ITU-T Focus Group on Trust and Identity for Humans and Agentic AI (FG-TIDA)', url: 'https://www.itu.int' },
      { '@type': 'Organization', name: 'W3C Credentials Community Group', url: 'https://www.w3.org/community/credentials/' },
      { '@type': 'Organization', name: 'Trust over IP Foundation', url: 'https://trustoverip.org' },
      { '@type': 'Organization', name: 'Agentic AI Foundation', url: 'https://agentic-ai.foundation' },
      { '@type': 'Organization', name: 'Linux Foundation', url: 'https://www.linuxfoundation.org' },
    ],
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.twitter,
      SOCIAL_LINKS.mastodon,
      SOCIAL_LINKS.orcid,
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bordeaux',
      addressCountry: 'FR',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

type ProjectSchemaProps = {
  name: string
  description: string
  slug: string
  locale: string
  technologies: string[]
  year: number
  sourceUrl?: string
}

export function ProjectSchema({
  name,
  description,
  slug,
  locale,
  technologies,
  year,
  sourceUrl,
}: ProjectSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': sourceUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    name,
    description,
    url: `${SITE_URL}/${locale}/projects/${slug}/`,
    dateCreated: String(year),
    keywords: technologies.join(', '),
    author: {
      '@type': 'Person',
      name: 'Maxime Mansiet',
      url: `${SITE_URL}/${locale}/`,
    },
    ...(sourceUrl ? { codeRepository: sourceUrl, programmingLanguage: technologies } : {}),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

type BlogPostSchemaProps = {
  title: string
  description: string
  date: string
  slug: string
  locale: string
  tags: string[]
}

export function BlogPostSchema({ title, description, date, slug, locale, tags }: BlogPostSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: date,
    author: {
      '@type': 'Person',
      name: 'Maxime Mansiet',
      url: `${SITE_URL}/${locale}/`,
    },
    url: `${SITE_URL}/${locale}/blog/${slug}/`,
    keywords: tags.join(', '),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
