import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/home/HomePage';
import { WindflowerPage } from '@/pages/windflower/WindflowerPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OffshorePage } from '@/pages/podcasts/OffshorePage';
import { DreamChasersPage } from '@/pages/podcasts/DreamChasersPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/windflower', element: <WindflowerPage /> },
      { path: '/podcasts/offshore-sailing-and-cruising', element: <OffshorePage /> },
      { path: '/podcasts/dream-chasers-and-eccentrics', element: <DreamChasersPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  // Matches Vite's `base` so routes work under a subfolder on GitHub Pages.
  basename: import.meta.env.BASE_URL,
});
