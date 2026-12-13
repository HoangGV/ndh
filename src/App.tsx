/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { POSTS } from './data/posts';
import { useDocumentMeta } from './hooks/useDocumentMeta';

const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const ArticleDetailView = lazy(() =>
  import('./views/ArticleDetailView').then((m) => ({
    default: m.ArticleDetailView,
  }))
);
const ToolsView = lazy(() =>
  import('./views/ToolsView').then((m) => ({ default: m.ToolsView }))
);
const ToolDetailView = lazy(() =>
  import('./views/ToolDetailView').then((m) => ({ default: m.ToolDetailView }))
);
const AboutView = lazy(() =>
  import('./views/AboutView').then((m) => ({ default: m.AboutView }))
);
const TagsView = lazy(() =>
  import('./views/TagsView').then((m) => ({ default: m.TagsView }))
);
const NotFoundView = lazy(() =>
  import('./views/NotFoundView').then((m) => ({ default: m.NotFoundView }))
);

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="py-16 text-center text-sm text-[#64748B] dark:text-[#94A3B8]"
    >
      Đang tải nội dung...
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Initialize theme from localStorage (Mặc định Light Mode)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ndh-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light';
    }
    return 'light';
  });

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ndh-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ndh-theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Synchronize browser history / popstate
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Chuẩn hóa đường dẫn (bỏ hậu tố .html nếu truy cập trực tiếp tệp tĩnh)
  const normalizedPath =
    currentPath === '/' ? '/' : currentPath.replace(/\.html$/i, '').replace(/\/$/, '') || '/';

  // Đồng bộ thẻ tiêu đề & OpenGraph khi chuyển trang trên trình duyệt
  useDocumentMeta(normalizedPath);

  // ROUTER LOGIC
  const renderView = () => {
    // 1. Home / Articles
    if (normalizedPath === '/' || normalizedPath === '') {
      return <HomeView key="all" onNavigate={navigateTo} />;
    }

    // 2. Tag Pages
    if (normalizedPath === '/tag') {
      return (
        <TagsView
          onNavigate={navigateTo}
          onSelectTag={(tag) => {
            navigateTo(`/tag/${encodeURIComponent(tag)}`);
          }}
        />
      );
    }

    if (normalizedPath.startsWith('/tag/')) {
      const tagName = decodeURIComponent(normalizedPath.replace('/tag/', ''));
      return <HomeView key={tagName} onNavigate={navigateTo} selectedTagFilter={tagName} />;
    }

    // 3. Tools Directory
    if (normalizedPath === '/tool') {
      return <ToolsView onNavigate={navigateTo} />;
    }

    // 4. Specific Tool Detail
    if (normalizedPath.startsWith('/tool/')) {
      const toolSlug = normalizedPath.replace('/tool/', '');
      return <ToolDetailView slug={toolSlug} onNavigate={navigateTo} />;
    }

    // 5. About Page
    if (normalizedPath === '/gioi-thieu') {
      return <AboutView onNavigate={navigateTo} />;
    }

    // 6. Direct Root Article Post Slugs
    const rawSlug = normalizedPath.replace(/^\//, '');
    const matchedPost = POSTS.find((p) => p.slug === rawSlug);

    if (matchedPost) {
      return <ArticleDetailView slug={matchedPost.slug} onNavigate={navigateTo} />;
    }

    // 7. 404 Not Found
    return (
      <NotFoundView
        onNavigate={navigateTo}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC] transition-colors duration-200 w-full max-w-full overflow-x-clip">
      <Header
        currentPath={normalizedPath}
        onNavigate={navigateTo}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 overflow-x-clip">
        <Suspense fallback={<RouteFallback />}>{renderView()}</Suspense>
      </main>

      <Footer onNavigate={navigateTo} />

      {/* Instant Search Modal (loaded on demand when opened) */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onNavigate={navigateTo}
          />
        </Suspense>
      )}
    </div>
  );
}
