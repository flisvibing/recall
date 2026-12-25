import { createBrowserRouter } from 'react-router';

import { routes } from './routes';

/**
 * Browser history: URLs stay readable (`/documents`). Hosting must serve
 * `index.html` for unknown paths; Vite's dev and preview servers already do.
 */
export const router = createBrowserRouter(routes);
