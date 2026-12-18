import { siteConfig } from '../siteConfig';
import { hasContentPlaceholder } from '../content';
import { absoluteUrl, buildOrganizationGraph, buildWebSiteGraph, type SeoPage } from '../seo/pages';
import type { BlogBlock, BlogPost } from './types';
import { whatIsVoiceBot } from './posts/what-is-voice-bot';
import { speedToLead } from './posts/speed-to-lead';
import { voiceBotVsHumanAgent } from './posts/voice-bot-vs-human-agent';
import { warmUpColdLeads } from './posts/warm-up-cold-leads';
import { chatbotVsVoicebot } from './posts/chatbot-vs-voicebot';
import { aiPhoneSalesAgent } from './posts/ai-phone-sales-agent';
import { hebrewVoiceBot } from './posts/hebrew-voice-bot';
import { voiceBotCost } from './posts/voice-bot-cost';
import { automaticPhoneAnswering } from './posts/automatic-phone-answering';
import { chooseVoiceBotVendor } from './posts/choose-voice-bot-vendor';
import { whatIsALead } from './posts/what-is-a-lead';
import { salesCallScript } from './posts/sales-call-script';
import { telemarketing } from './posts/telemarketing';
import { callRecordingLaw } from './posts/call-recording-law';
import { aiSalesCalls } from './posts/ai-sales-calls';
import { aiForSmallBusiness } from './posts/ai-for-small-business';

export type { BlogPost } from './types';

/** כל המאמרים, החדש ראשון. מאמר חדש = קובץ ב-posts ושורה כאן. */
export const blogPosts: BlogPost[] = [
  aiSalesCalls,
  aiForSmallBusiness,
  salesCallScript,
  whatIsALead,
  telemarketing,
  callRecordingLaw,
  aiPhoneSalesAgent,
  voiceBotCost,
  hebrewVoiceBot,
  chooseVoiceBotVendor,
  automaticPhoneAnswering,
  whatIsVoiceBot,
  speedToLead,
  voiceBotVsHumanAgent,
  warmUpColdLeads,
  chatbotVsVoicebot,
];

export const BLOG_PATH = '/blog';

export const blogIndexPage: SeoPage = {
  path: BLOG_PATH,
  title: 'הבלוג של קוליד: בוטים קוליים, AI ומכירות',
  description:
    'מדריכים מעשיים על בוטים קוליים, זמן תגובה ללידים, חימום לידים קרים ושילוב AI בתהליך המכירה. כתוב לבעלי עסקים ולמנהלי מכירות, בלי סיסמאות.',
  ogType: 'website',
};

export function blogPostPath(post: BlogPost): string {
  return `${BLOG_PATH}/${post.slug}`;
}

export function blogPostHref(post: BlogPost): string {
  return `${blogPostPath(post)}/`;
}

export function findBlogPostByPath(path: string): BlogPost | undefined {
  const normalized = path.replace(/\/+$/, '').toLowerCase();
  return blogPosts.find((post) => blogPostPath(post) === normalized);
}

export function blogPostSeoPage(post: BlogPost): SeoPage {
  return {
    path: blogPostPath(post),
    title: post.title,
    description: post.description,
    ogType: 'article',
  };
}

/** מזהה עוגן לכל H2, לתוכן העניינים */
export function sectionId(index: number): string {
  return `part-${index + 1}`;
}

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
      return block.text;
    case 'ul':
    case 'ol':
      return block.items.join(' ');
    case 'table':
      return [block.caption, ...block.head, ...block.rows.flat()].join(' ');
    default:
      return '';
  }
}

export function countWords(post: BlogPost): number {
  const text = [
    ...post.blocks.map(blockText),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}

/** זמן קריאה בדקות, לפי כ-200 מילים לדקה */
export function readMinutes(post: BlogPost): number {
  return Math.max(1, Math.round(countWords(post) / 200));
}

export function formatHebrewDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('he-IL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function relatedPosts(post: BlogPost): BlogPost[] {
  return post.related
    .map((slug) => blogPosts.find((item) => item.slug === slug))
    .filter((item): item is BlogPost => Boolean(item));
}

/** מטא-דאטה לכל עמודי הבלוג, לסקריפט ה-build (HTML סטטי ו-sitemap) */
export function blogSeoPages(): Record<string, { title: string; description: string; lastmod: string }> {
  const latest = blogPosts
    .map((post) => post.dateModified ?? post.datePublished)
    .sort()
    .at(-1) as string;
  return {
    [BLOG_PATH]: {
      title: blogIndexPage.title,
      description: blogIndexPage.description,
      lastmod: latest,
    },
    ...Object.fromEntries(
      blogPosts.map((post) => [
        blogPostPath(post),
        {
          title: post.title,
          description: post.description,
          lastmod: post.dateModified ?? post.datePublished,
        },
      ]),
    ),
  };
}

const organizationId = `${siteConfig.siteUrl}/#organization`;
const blogId = `${absoluteUrl(BLOG_PATH)}#blog`;

function buildBreadcrumbs(items: { name: string; path: string }[]) {
  const last = items[items.length - 1];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(last.path)}#breadcrumbs`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildBlogIndexJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationGraph(),
      buildWebSiteGraph(),
      {
        '@type': 'Blog',
        '@id': blogId,
        url: absoluteUrl(BLOG_PATH),
        name: blogIndexPage.title,
        description: blogIndexPage.description,
        inLanguage: 'he',
        publisher: { '@id': organizationId },
        isPartOf: { '@id': `${siteConfig.siteUrl}/#website` },
        blogPost: blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.h1,
          url: absoluteUrl(blogPostPath(post)),
          datePublished: post.datePublished,
        })),
      },
      buildBreadcrumbs([
        { name: 'דף הבית', path: '/' },
        { name: 'בלוג', path: BLOG_PATH },
      ]),
    ],
  };
}

export function buildBlogPostJsonLd(post: BlogPost) {
  const pageUrl = absoluteUrl(blogPostPath(post));
  // תשובה עם placeholder לא נכנסת לסכמה עד שישלימו נתון אמיתי
  const faqs = post.faqs.filter((item) => !hasContentPlaceholder(item.answer));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationGraph(),
      buildWebSiteGraph(),
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline: post.h1,
        description: post.description,
        inLanguage: 'he',
        articleSection: post.category,
        wordCount: countWords(post),
        author: { '@type': 'Organization', name: siteConfig.brandName, url: `${siteConfig.siteUrl}/` },
        publisher: { '@id': organizationId },
        datePublished: post.datePublished,
        dateModified: post.dateModified ?? post.datePublished,
        image: absoluteUrl(post.hero.src),
        mainEntityOfPage: pageUrl,
        isPartOf: { '@id': blogId },
      },
      {
        '@type': 'Blog',
        '@id': blogId,
        url: absoluteUrl(BLOG_PATH),
        name: blogIndexPage.title,
        publisher: { '@id': organizationId },
      },
      buildBreadcrumbs([
        { name: 'דף הבית', path: '/' },
        { name: 'בלוג', path: BLOG_PATH },
        { name: post.h1, path: blogPostPath(post) },
      ]),
      ...(faqs.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: faqs.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };
}
