import { renderToString } from 'react-dom/server';
import App from './App';
import { siteName, siteUrl } from './data/catalog';
import { getPage, pagePaths } from './lib/pages';

export { getPage, pagePaths, siteName, siteUrl };

export const render = (pathname: string) => renderToString(<App pathname={pathname} />);
