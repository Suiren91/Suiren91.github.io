import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { localeStaticPaths, entryLocale, entrySlug, localePath, ui } from '../../i18n';
import { profile } from '../../profile';

export const getStaticPaths = localeStaticPaths;

export async function GET(context: APIContext & { props: { locale: 'ja' | 'en' } }) {
  const { locale } = context.props;
  const posts = (await getCollection('articles', (e) => entryLocale(e) === locale && !e.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return rss({
    title: `${profile.name} ${ui[locale].nav.articles}`,
    description: profile.tagline[locale],
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: localePath(locale, `/articles/${entrySlug(p)}/`),
    })),
  });
}
