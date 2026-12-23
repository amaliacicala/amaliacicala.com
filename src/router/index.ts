import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import seo from '../content/seo.json';

const pages = seo.pages as Record<string, { title: string; description: string }>;

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
      meta: pages['/']
    },
    {
      path: '/experience',
      name: 'Experience',
      component: () => import('../views/ExperienceView.vue'),
      meta: pages['/experience']
    },
    {
      path: '/services',
      name: 'Services',
      component: () => import('../views/ServicesView.vue'),
      meta: pages['/services']
    },
    {
      path: '/photos',
      name: 'Photos',
      component: () => import('../views/photos/PhotosView.vue'),
      meta: pages['/photos']
    },
    {
      path: '/photos/:slug',
      name: 'Album',
      component: () => import('../views/photos/AlbumView.vue')
    },
    // Old pages from the previous site
    { path: '/artist-management', redirect: { path: '/', hash: '#roster' } },
    { path: '/music-digital-marketing', redirect: { path: '/', hash: '#about' } },
    { path: '/photos/albums', redirect: '/photos' },
    { path: '/photos/contacts', redirect: { path: '/', hash: '#contact' } },
    { path: '/photos/gallery/:id', redirect: '/photos' },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Page not found | Amalia Cicala', description: 'This page does not exist.', noindex: true }
    }
  ],
  scrollBehavior(to, from, saved) {
    const target = saved || (to.hash ? { el: to.hash, top: 72, behavior: 'smooth' as const } : { top: 0 });
    // When the page changes, wait for the fade between pages to finish
    if (to.path !== from.path) return new Promise((resolve) => setTimeout(() => resolve(target), 340));
    return target;
  }
});

function headTag(selector: string, create: () => HTMLElement) {
  let tag = document.head.querySelector(selector) as HTMLElement | null;
  if (!tag) {
    tag = create();
    document.head.appendChild(tag);
  }
  return tag;
}
const metaTag = (attr: string, key: string) =>
  headTag(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  });

/** Keep title, description, canonical and share tags in step with the page shown. */
export function setMeta(title?: string, description?: string, noindex = false) {
  if (title) {
    document.title = title;
    metaTag('property', 'og:title').setAttribute('content', title);
  }
  if (description) {
    metaTag('name', 'description').setAttribute('content', description);
    metaTag('property', 'og:description').setAttribute('content', description);
  }
  const path = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/$/, '');
  const url = seo.site + path;
  const canonical = headTag('link[rel="canonical"]', () => {
    const l = document.createElement('link');
    l.setAttribute('rel', 'canonical');
    return l;
  });
  canonical.setAttribute('href', url);
  metaTag('property', 'og:url').setAttribute('content', url);
  const robots = document.head.querySelector('meta[name="robots"]');
  if (noindex) metaTag('name', 'robots').setAttribute('content', 'noindex');
  else robots?.remove();
}

router.afterEach((to) => {
  setMeta(to.meta.title as string | undefined, to.meta.description as string | undefined, Boolean(to.meta.noindex));
});

export default router;
