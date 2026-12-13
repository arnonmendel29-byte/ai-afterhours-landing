import { findBlogPostByPath } from '../blog';
import { BlogPostPage } from './BlogPostPage';
import { NotFoundPage } from './NotFoundPage';

/** בוחר את המאמר לפי הכתובת. כתובת שלא קיימת מקבלת עמוד 404 */
export function BlogPostRoute({ path }: { path: string }) {
  const post = findBlogPostByPath(path);
  if (!post) return <NotFoundPage />;
  return <BlogPostPage post={post} />;
}
