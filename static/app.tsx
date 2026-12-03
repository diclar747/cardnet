import Solutions from '../app/soluciones/page';
import ThemePicker from '../app/theme-picker';
import Pwa from '../app/pwa';
import CatalogPanel from './catalog-panel';
import { ProjectPage } from './project-pages';
import Cardy from './cardy';
import CookieBanner from './cookie-banner';
import { siteRoutes } from '../lib/site-catalog';

export default function StaticApp({ path = '/' }: { path?: string }) {
  const slug = path.split('/').filter(Boolean)[0] ?? '';
  if (slug === 'instalar') return <><Pwa installationPage/><ThemePicker/></>;
  const content = slug === 'panel' ? <CatalogPanel/> : siteRoutes.includes(slug)
    ? <ProjectPage slug={slug}/>
    : <Solutions panelHref="/productos/" staticMode/>;
  return <>{content}<Pwa/><ThemePicker/><Cardy slug={slug}/><CookieBanner/></>;
}
