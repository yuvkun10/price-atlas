import { createRouter, createHashHistory } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

export function getRouter() {
  return createRouter({
    history: import.meta.env.VITE_PORTFOLIO ? createHashHistory() : undefined,
    routeTree,
    scrollRestoration: true,
  });
}
declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
