/**
 * מבנה מאמר בבלוג. כדי להוסיף מאמר חדש:
 * 1. יוצרים קובץ ב-src/blog/posts/<slug>.ts שמייצא BlogPost.
 * 2. מוסיפים אותו למערך blogPosts ב-src/blog/index.ts.
 * זהו. העמוד, ה-sitemap, ה-JSON-LD וה-HTML הסטטי נוצרים ממנו אוטומטית.
 */

export type BlogLink = {
  /** הטקסט בתוך הפסקה שיהפוך לקישור (מופע ראשון) */
  phrase: string;
  /** קישור פנימי עם / בסוף, או כתובת חיצונית מלאה למקור */
  href: string;
};

export type BlogBlock =
  | { type: 'p'; text: string; links?: BlogLink[] }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  /** תיבת קריאה לפעולה באמצע המאמר */
  | { type: 'cta' };

export type BlogFaq = { question: string; answer: string };

/** מקור חיצוני שמצוטט במאמר */
export type BlogSource = { label: string; href: string };

export type BlogPost = {
  slug: string;
  /** Title לגוגל, עד כ-60 תווים */
  title: string;
  /** Description לגוגל, עד כ-155 תווים */
  description: string;
  h1: string;
  /** תקציר לכרטיס בעמוד הבלוג */
  excerpt: string;
  category: string;
  datePublished: string;
  dateModified?: string;
  hero: { src: string; alt: string; width: number; height: number };
  blocks: BlogBlock[];
  faqs: BlogFaq[];
  sources: BlogSource[];
  /** slug של 2–3 מאמרים קשורים */
  related: string[];
};
