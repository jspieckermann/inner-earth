import { Routes } from '@angular/router';
import { TranslationKey } from './core/i18n/de';

const placeholder = () => import('./shared/placeholder-page').then((m) => m.PlaceholderPage);

/** Routentitel sind Übersetzungsschlüssel (siehe I18nTitleStrategy). */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'map' },
  {
    path: 'map',
    title: 'nav.map' satisfies TranslationKey,
    loadComponent: () => import('./features/map/world-map').then((m) => m.WorldMap),
  },
  {
    path: 'knowledge',
    title: 'nav.knowledge' satisfies TranslationKey,
    loadComponent: placeholder,
    data: { headingKey: 'nav.knowledge' satisfies TranslationKey },
  },
  {
    path: 'discover',
    title: 'nav.discover' satisfies TranslationKey,
    loadComponent: placeholder,
    data: { headingKey: 'nav.discover' satisfies TranslationKey },
  },
  {
    path: 'settings',
    title: 'nav.settings' satisfies TranslationKey,
    loadComponent: () => import('./features/settings/settings-page').then((m) => m.SettingsPage),
  },
  {
    path: 'volcano/:id',
    title: 'page.volcano' satisfies TranslationKey,
    loadComponent: placeholder,
    data: { headingKey: 'page.volcano' satisfies TranslationKey, showBackToMap: true },
  },
  {
    path: '**',
    title: 'page.notFound' satisfies TranslationKey,
    loadComponent: () => import('./features/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];
