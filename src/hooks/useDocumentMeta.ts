import { useEffect } from 'react';
import { POSTS } from '../data/posts';

export function useDocumentMeta(normalizedPath: string) {
  useEffect(() => {
    const siteName = 'Người Đồng Hành';
    const siteOrigin = window.location.origin;
    const defaultTitle = 'Người Đồng Hành - Cùng đổi mới, cùng phát triển';
    const defaultDesc =
      'Cùng Người Đồng Hành tìm hiểu những phương pháp, kĩ thuật dạy học hiện đại và xây dựng các công cụ học tập số';
    const defaultImage = `${siteOrigin}/nguoi-dong-hanh-ndh.webp`;

    let pageTitle = defaultTitle;
    let ogTitle = defaultTitle;
    let description = defaultDesc;
    let image = defaultImage;
    let ogType = 'website';

    if (normalizedPath === '/tool') {
      pageTitle = `Công cụ - ${siteName}`;
      ogTitle = `Công cụ học tập - ${siteName}`;
      description =
        'Hệ sinh thái công cụ học tập và giảng dạy miễn phí trên Người Đồng Hành: Mô phỏng Công nghệ, Aplus NDH, FreeDocs NDH, 8051 NDH, Tools NDH, ArUco NDH, NDH ESP và đếm từ.';
    } else if (normalizedPath === '/tag') {
      pageTitle = `Tags - ${siteName}`;
      ogTitle = `Tags và chủ đề bài viết - ${siteName}`;
      description =
        'Khám phá toàn bộ chủ đề bài viết, phương pháp dạy học hiện đại và công cụ số tại Người Đồng Hành.';
    } else if (normalizedPath.startsWith('/tag/')) {
      const tagName = decodeURIComponent(normalizedPath.replace('/tag/', ''));
      pageTitle = `#${tagName} - ${siteName}`;
      ogTitle = `Chủ đề: ${tagName} - ${siteName}`;
      description = `Danh sách bài viết thuộc chủ đề ${tagName} trên Người Đồng Hành.`;
    } else if (normalizedPath === '/gioi-thieu') {
      pageTitle = `Giới thiệu - ${siteName}`;
      ogTitle = `Giới thiệu - ${siteName}`;
      description =
        'Tìm hiểu về Hoàng Lam và hệ sinh thái Người Đồng Hành – không gian chia sẻ tài liệu, phương pháp dạy học và công cụ miễn phí.';
    } else if (
      normalizedPath !== '/' &&
      !normalizedPath.startsWith('/tag/') &&
      !normalizedPath.startsWith('/tool/')
    ) {
      const slug = normalizedPath.replace(/^\//, '');
      const matchedPost = POSTS.find((p) => p.slug === slug);
      if (matchedPost) {
        pageTitle = `${matchedPost.title} | ${siteName}`;
        ogTitle = matchedPost.title;
        description = matchedPost.description || defaultDesc;
        if (matchedPost.cover) {
          image = /^https?:\/\//i.test(matchedPost.cover)
            ? matchedPost.cover
            : `${siteOrigin}${matchedPost.cover.startsWith('/') ? '' : '/'}${matchedPost.cover}`;
        }
        ogType = 'article';
      }
    }

    document.title = pageTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const canonicalUrl = `${siteOrigin}${normalizedPath === '/' ? '/' : normalizedPath}`;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', ogTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:secure_url"]', image);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:type"]', ogType);
    setMeta('meta[name="twitter:title"]', ogTitle);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
  }, [normalizedPath]);
}
