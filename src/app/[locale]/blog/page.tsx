import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { getAllBlogPosts } from '@/lib/mdx'
import { alternatesFor } from '@/lib/metadata'
import { BlogCard } from '@/components/ui/blog-card'
import { routing } from '@/i18n/routing'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'nav' })

  return {
    title: t('blog'),
    alternates: alternatesFor(locale, '/blog/'),
  }
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'nav' })
  const ct = await getTranslations({ locale, namespace: 'common' })
  const posts = await getAllBlogPosts(locale)

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="font-serif text-2xl font-semibold mb-8">{t('blog')}</h1>

      {posts.length === 0 ? (
        <p className="text-sm text-foreground-secondary">
          {ct('noContent')}
        </p>
      ) : (
        <div>
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              slug={post.slug}
              frontmatter={post.frontmatter}
              locale={locale}
            />
          ))}
        </div>
      )}
    </div>
  )
}
