import type { NewsItem } from '@/types/content';
import { visible } from '@/utils/content';

/**
 * News and company updates (/news), newest first by `date`. No news has been
 * supplied yet. The `[Exemplo]` entry is DEMO data (status `draft`) that previews the
 * layout in development only; replace it with real news and set `status: 'published'`.
 *
 * Cover images: WebP in /public/images/news/ (~1600 px wide).
 */
export const news: NewsItem[] = [
  {
    id: 'example-news',
    status: 'draft',
    date: '2026-12-01',
    title: { pt: '[Exemplo] Título da notícia', en: '[Example] News headline' },
    summary: {
      pt: 'Entrada de demonstração para pré-visualizar a página de notícias. Substituir por uma notícia real.',
      en: 'Demo entry to preview the news page. Replace with a real news item.',
    },
    body: {
      pt: [
        'Primeiro parágrafo da notícia. Cada parágrafo é uma entrada da lista.',
        'Segundo parágrafo da notícia.',
      ],
      en: [
        'First paragraph of the news item. Each paragraph is one list entry.',
        'Second paragraph of the news item.',
      ],
    },
    cover: {
      src: '/images/site/gallery/yard-visit-1.webp',
      alt: {
        pt: 'Visita ao estaleiro da Companhia Ulemba',
        en: 'A visit to the Companhia Ulemba yard',
      },
    },
  },
];

/** Visible news, newest first. */
export const latestNews = () => visible(news).sort((a, b) => b.date.localeCompare(a.date));
