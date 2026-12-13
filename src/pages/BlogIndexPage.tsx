import { applyDocumentMeta } from '../seo/documentMeta';
import {
  BLOG_PATH,
  blogIndexPage,
  blogPostHref,
  blogPosts,
  buildBlogIndexJsonLd,
  formatHebrewDate,
  readMinutes,
} from '../blog';
import { BlogCta, BlogLayout } from './BlogLayout';
import { useEffect } from 'react';

export function BlogIndexPage() {
  useEffect(() => {
    applyDocumentMeta({ page: blogIndexPage, jsonLd: buildBlogIndexJsonLd() });
  }, []);

  return (
    <BlogLayout currentPath={BLOG_PATH}>
      <div className="blog-index">
        <nav className="blog-breadcrumbs" aria-label="פירורי לחם">
          <ol>
            <li>
              <a href="/">דף הבית</a>
            </li>
            <li aria-current="page">בלוג</li>
          </ol>
        </nav>
        <header className="blog-index__header">
          <h1>הבלוג של קוליד: בוטים קוליים, AI ומכירות</h1>
          <p>
            מה שאנחנו רואים בשטח כשעסקים מנסים לחזור ללידים בזמן: מתי בוט קולי עוזר, מתי עדיף נציג,
            ואיך לא לשרוף לידים שכבר שילמתם עליהם. כתוב לבעלי עסקים ולמנהלי מכירות, בלי ז׳רגון.
          </p>
        </header>

        <ul className="blog-grid">
          {blogPosts.map((post) => (
            <li className="blog-card" key={post.slug}>
              <img
                className="blog-card__image"
                src={post.hero.src}
                alt={post.hero.alt}
                width={post.hero.width}
                height={post.hero.height}
                loading="lazy"
                decoding="async"
              />
              <div className="blog-card__body">
                <p className="blog-category">{post.category}</p>
                <h2 className="blog-card__title">
                  <a href={blogPostHref(post)}>{post.h1}</a>
                </h2>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <p className="blog-card__meta">
                  <time dateTime={post.datePublished}>{formatHebrewDate(post.datePublished)}</time>
                  <span>{readMinutes(post)} דקות קריאה</span>
                </p>
                <a className="blog-card__link" href={blogPostHref(post)} aria-label={`לקריאה: ${post.h1}`}>
                  לקריאה
                </a>
              </div>
            </li>
          ))}
        </ul>

        <BlogCta path={BLOG_PATH} />
      </div>
    </BlogLayout>
  );
}
