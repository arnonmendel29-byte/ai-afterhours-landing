import { BrandLogo } from '../BrandLogo';
import { LeadCtaStrip } from '../SiteLeadCtas';
import { SiteHeader } from '../SiteHeader';
import { leadFormHref } from '../leadForm';
import { siteConfig } from '../siteConfig';
import type { ReactNode } from 'react';
import './SeoArticlePage.css';
import './BlogPage.css';

export function BlogLayout({ currentPath, children }: { currentPath: string; children: ReactNode }) {
  return (
    <div className="site-shell seo-article-page blog-page">
      <a className="skip-link" href="#blog-main">
        דילוג לתוכן
      </a>
      <SiteHeader className="site-header--standalone" currentPath={currentPath} />
      <main id="blog-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <BrandLogo href="/" compact />
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. <a href="/">חזרה לעמוד הבית</a> ·{' '}
            <a href="/blog/">בלוג</a> ·{' '}
            <a href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phoneDisplay}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/** תיבת קריאה לפעולה: הדגמה, וואטסאפ וטלפון */
export function BlogCta({
  path,
  title = 'רוצים לשמוע איך זה נשמע אצלכם?',
  text = 'נבנה יחד שיחה לדוגמה על הלידים של העסק שלכם, ותשמעו את הבוט לפני שמחליטים משהו.',
  headingLevel = 'h2',
}: {
  path: string;
  title?: string;
  text?: string;
  headingLevel?: 'h2' | 'p';
}) {
  const Heading = headingLevel;
  return (
    <aside className="blog-cta" aria-label="קבלת הדגמה">
      <Heading className="blog-cta__title">{title}</Heading>
      <p className="blog-cta__text">{text}</p>
      <LeadCtaStrip align="start" formHref={leadFormHref(path)} />
      <p className="blog-cta__phone">
        או התקשרו: <a href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phoneDisplay}</a>
      </p>
    </aside>
  );
}
