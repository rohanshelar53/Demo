
import React from 'react';
import { Outlet } from 'react';
import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { CharacterListPage } from '../pages/CharacterListPage';
import { CharacterDetailPage } from '../pages/CharacterDetailPage';

const Root = createRootRoute({
  component: () => <div><Outlet /></div>,
});

const List = createRoute({
  getParentRoute: () => Root,
  path: '/',
  component: CharacterListPage,
});

const Detail = createRoute({
  getParentRoute: () => Root,
  path: '/character/$id',
  component: CharacterDetailPage,
});

const routeTree = Root.addChildren([List, Detail]);

export const router = createRouter({
  routeTree,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
