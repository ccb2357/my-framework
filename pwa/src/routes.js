import { appConfig } from './config.js';
import Hello from './pages/Hello.vue';
import TransitionPage from './pages/Transition.vue';
import { clientAuth } from './services/session.js';
import { requireClient, requireGuest } from './services/client-route.js';
import { transitions } from './transitions.js';
const routes = [
  { path: '/', component: Hello },
  { path: '/esqueci-senha/', asyncComponent: () => import('./pages/Recovery.vue') },
  { path: '/redefinir-senha/', asyncComponent: () => import('./pages/Recovery.vue'), options: { props: { reset: true } } },
  { path: '/entrar/', asyncComponent: () => import('./pages/Access.vue'), beforeEnter: context => requireGuest(clientAuth, context) },
  { path: '/cadastro/', asyncComponent: () => import('./pages/Access.vue'), beforeEnter: context => requireGuest(clientAuth, context), options: { props: { registration: true } } },
  { path: '/conta/', asyncComponent: () => import('./pages/Account.vue'), beforeEnter: context => requireClient(clientAuth, context) },
  ...transitions.map(effect => ({ path: `/transition/${effect}/`, component: TransitionPage, options: { transition: `f7-${effect}`, props: { effect } } })),
];

export default appConfig.backendEnabled === false ? routes.filter(route => route.path === '/' || route.path.startsWith('/transition/')) : routes;
