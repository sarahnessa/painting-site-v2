import { createBrowserRouter } from 'react-router-dom';
import { App } from './App.tsx';
import { Contact } from './Contact.tsx';

export const APP_ROUTES = {
  home: '/',
  contact: '/contact',
} as const;

export const router = createBrowserRouter(
  [
    { path: APP_ROUTES.home, element: <App /> },
    { path: APP_ROUTES.contact, element: <Contact /> },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
