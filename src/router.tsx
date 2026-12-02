import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/home/HomePage';
import { WindflowerPage } from '@/pages/windflower/WindflowerPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/windflower', element: <WindflowerPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  // Matches Vite's `base` so routes work under a subfolder on GitHub Pages.
  basename: import.meta.env.BASE_URL,
});
