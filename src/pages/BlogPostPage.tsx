import { applyDocumentMeta } from '../seo/documentMeta';
import {
  blogPostHref,
  blogPostPath,
  blogPostSeoPage,
  buildBlogPostJsonLd,
  formatHebrewDate,
  readMinutes,
  relatedPosts,
  sectionId,
  type BlogPost,
} from '../blog';
import type { BlogBlock, BlogLink } from '../blog/types';
import { BlogCta, BlogLayout } from './BlogLayout';
import { useEffect, type ReactNode } from 'react';

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function linkedText(text: string, links: BlogLink[] = []): ReactNode {
  if (links.length === 0) return text;
  const nodes: ReactNode[] = [];
  let rest = text;
  links.forEach((link, index) => {
    const at = rest.indexOf(link.phrase);
    if (at < 0) return;
    nodes.push(rest.slice(0, at));
    nodes.push(
      isExternal(link.href) ? (
        <a href={link.href} key={index} target="_blank" rel="noopener noreferrer">
          {link.phrase}
        </a>
      ) : (
        <a href={link.href} key={index}>
          {link.phrase}
        </a>
      ),
    );
    rest = rest.slice(at + link.phrase.length);
  });
  nodes.push(rest);
  return nodes;
}

function PostBlocks({ post }: { post: BlogPost }) {
  let h2Index = 0;
  return post.blocks.map((block: BlogBlock, index) => {
    switch (block.type) {
      case 'h2':
        return (
          <h2 key={index} id={sectionId(h2Index++)}>
            {block.text}
          </h2>
        );
      case 'h3':
        return <h3 key={index}>{block.text}</h3>;
      case 'ul':
        return (
          <ul key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      case 'ol':
        return (
          <ol key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      case 'table':
        return (
          <div className="blog-table" key={index} role="region" aria-label={block.caption} tabIndex={0}>
            <table>
              <caption>{block.caption}</caption>
              <thead>
                <tr>
                  {block.head.map((cell) => (
                    <th scope="col" key={cell}>
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th scope="row" key={cellIndex}>
                          {cell}
                        </th>
                      ) : (
                        <td key={cellIndex}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'cta':
        return <BlogCta key={index} path={blogPostPath(post)} headingLevel="p" />;
      default:
        return <p key={index}>{linkedText(block.text, block.links)}</p>;
    }
  });
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  useEffect(() => {
    applyDocumentMeta({ page: blogPostSeoPage(post), jsonLd: buildBlogPostJsonLd(post) });
  }, [post]);

  const path = blogPostPath(post);
  const headings = post.blocks.filter((block) => block.type === 'h2');
  const related = relatedPosts(post);

  return (
    <BlogLayout currentPath="/blog">
      <article className="seo-article blog-post">
        <nav className="blog-breadcrumbs" aria-label="פירורי לחם">
          <ol>
            <li>
              <a href="/">דף הבית</a>
            </li>
            <li>
              <a href="/blog/">בלוג</a>
            </li>
            <li aria-current="page">{post.h1}</li>
          </ol>
        </nav>
        <header className="seo-article__header">
          <p className="blog-category">{post.category}</p>
          <h1>{post.h1}</h1>
          <p className="seo-article__byline">
            <span>צוות קוליד</span>
            <time dateTime={post.datePublished}>{formatHebrewDate(post.datePublished)}</time>
            <span>{readMinutes(post)} דקות קריאה</span>
          </p>
          <figure className="seo-article__hero">
            <img
              src={post.hero.src}
              alt={post.hero.alt}
              width={post.hero.width}
              height={post.hero.height}
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </header>

        <nav className="blog-toc" aria-labelledby="blog-toc-title">
          <p id="blog-toc-title" className="blog-toc__title">
            מה במאמר
          </p>
          <ol>
            {headings.map((heading, index) => (
              <li key={heading.text}>
                <a href={`#${sectionId(index)}`}>{heading.text}</a>
              </li>
            ))}
            <li>
              <a href="#blog-faq">שאלות נפוצות</a>
            </li>
          </ol>
        </nav>

        <div className="seo-article__body">
          <PostBlocks post={post} />

          <section aria-labelledby="blog-faq" className="blog-faq">
            <h2 id="blog-faq">שאלות נפוצות</h2>
            {post.faqs.map((item) => (
              <details key={item.question}>
                <summary>
                  <h3>{item.question}</h3>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          {post.sources.length > 0 && (
            <section className="blog-sources" aria-labelledby="blog-sources-title">
              <h2 id="blog-sources-title">מקורות</h2>
              <ul>
                {post.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <BlogCta path={path} title="רוצים לראות את זה על הלידים שלכם?" />

          {related.length > 0 && (
            <section className="blog-related" aria-labelledby="blog-related-title">
              <h2 id="blog-related-title">עוד מהבלוג</h2>
              <div className="blog-related__list">
                {related.map((item) => (
                  <a className="blog-related__item" href={blogPostHref(item)} key={item.slug}>
                    <span className="blog-category">{item.category}</span>
                    <span className="blog-related__title">{item.h1}</span>
                    <span className="blog-card__meta">{readMinutes(item)} דקות קריאה</span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </BlogLayout>
  );
}
