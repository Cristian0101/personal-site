import type { Metadata } from 'next'
import Link from 'next/link'
import { Newsletter } from '@/components/site/Newsletter'
import { ReadingNext } from '@/components/site/ReadingNext'
import { ReadingProgress } from '@/components/site/ReadingProgress'
import { rules } from '@/lib/rules'
import { readTime } from '@/lib/read-time'
import { graphSchema, PERSON_ID, personSchema, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: '29 Things I Know So Far — Cristian Sanchez-Aguilera',
  description: 'Principles Cristian Sanchez-Aguilera has collected from doing, failing, and paying attention.',
  alternates: { canonical: '/rules' },
  openGraph: {
    title: '29 Things I Know So Far',
    description: 'Principles collected from doing, failing, and paying attention.',
    url: `${SITE_URL}/rules`,
    type: 'article',
  },
}

export default function RulesPage() {
  const schema = graphSchema(
    personSchema,
    {
      '@type': 'Article',
      '@id': `${SITE_URL}/rules#article`,
      headline: '29 Things I Know So Far',
      description: 'Principles collected from doing, failing, and paying attention.',
      url: `${SITE_URL}/rules`,
      mainEntityOfPage: `${SITE_URL}/rules`,
      publisher: { '@id': PERSON_ID },
    },
  )

  return (
    <main id="main" className="rules-doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Link href="/blog" className="blog-back">
        ← Writing
      </Link>

      <p className="blog-doc__label">Rules</p>
      <h1>29 Things I Know <em>So Far</em></h1>
      <p className="blog-doc__lede">
        Principles collected from doing, failing, and paying attention. Updated as I learn.
      </p>

      <ReadingProgress id="rules">{readTime(rules.join(' '))}</ReadingProgress>
      <ol className="rules-list" data-reading-body tabIndex={-1}>
        {rules.map((rule, i) => (
          <li key={i}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <p style={{ margin: 0 }}>{rule}</p>
          </li>
        ))}
      </ol>

      <ReadingNext current="/rules" />
      <Newsletter />
      <footer className="blog-footer">
        <Link href="/blog">← Back to writing</Link>
      </footer>
    </main>
  )
}
