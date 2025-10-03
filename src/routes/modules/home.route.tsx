import type { RouteWithMeta } from '@/hooks/use-title';
import { lazy } from 'react';
const HomePage = lazy(() => import('@/pages/home'));

const homeRoutes: RouteWithMeta[] = [
  {
    path: '/home',
    name: 'home',
    title: 'Example | Home',
    element: <HomePage />
  },
];

export default homeRoutes;
