import { createBrowserRouter } from 'react-router';

import { appBasename } from './basename';
import { routes } from './routes';

/**
 * Browser history: URLs stay readable (`/documents`). Hosting must serve
 * `index.html` for unknown paths: Vite's dev and preview servers do, and on GitHub
 * Pages `public/404.html` forwards the request back to the app shell.
 *
 * `basename` keeps the same URLs working under a deployment subpath (`/recall/`).
 */
export const router = createBrowserRouter(routes, { basename: appBasename });
