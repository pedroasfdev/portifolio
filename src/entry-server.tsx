import { renderToString } from 'react-dom/server';
import App, { getPage, pagePaths } from './App';
import { siteName, siteUrl } from './data/catalog';

export { getPage, pagePaths, siteName, siteUrl };

export const render = (pathname: string) => renderToString(<App pathname={pathname} />);
