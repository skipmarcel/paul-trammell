import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/home/HomePage';
import { WindflowerPage } from '@/pages/windflower/WindflowerPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: '/', element: <HomePage /> },
        { path: '/windflower', element: <WindflowerPage /> },
        // The podcast pages (and their episode data) load only when visited.
        {
          path: '/podcasts/offshore-sailing-and-cruising',
          lazy: () => import('@/pages/podcasts/OffshorePage').then((m) => ({ Component: m.OffshorePage })),
        },
        {
          path: '/podcasts/dream-chasers-and-eccentrics',
          lazy: () => import('@/pages/podcasts/DreamChasersPage').then((m) => ({ Component: m.DreamChasersPage })),
        },
        {
          path: '/bio',
          lazy: () => import('@/pages/bio/BioPage').then((m) => ({ Component: m.BioPage })),
        },
        {
          // Same path as the old Wix page. Linked from the Bio page rather than the nav.
          path: '/interviews',
          lazy: () => import('@/pages/interviews/InterviewsPage').then((m) => ({ Component: m.InterviewsPage })),
        },
        {
          path: '/books',
          lazy: () => import('@/pages/books/BooksPage').then((m) => ({ Component: m.BooksPage })),
        },
        {
          // Same path as the old Wix page, so existing links keep working.
          path: '/fish-and-coral-of-the-bahamas',
          lazy: () => import('@/pages/fishcoral/FishCoralPage').then((m) => ({ Component: m.FishCoralPage })),
        },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    // Matches Vite's `base` so routes work under a subfolder on GitHub Pages.
    basename: import.meta.env.BASE_URL,
  },
);
