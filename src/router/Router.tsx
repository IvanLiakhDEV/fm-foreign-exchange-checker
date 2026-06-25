import { ComparePage } from '../pages/ComparePage.tsx';
import { FavoritesPage } from '../pages/FavoritesPage.tsx';
import { HistoryPage } from '../pages/HistoryPage.tsx';
import { createBrowserRouter } from 'react-router';
import { LogPage } from '../pages/LogPage.tsx';

export const router = createBrowserRouter([
    { path: '/', element: <HistoryPage /> },
    { path: '/favorites', element: <FavoritesPage /> },
    { path: '/compare', element: <ComparePage /> },
    { path: '/log', element: <LogPage /> },
]);
