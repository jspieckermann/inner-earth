import { Routes } from '@angular/router';
import { TranslationKey } from '../../core/i18n/de';
import { findChapter } from './chapters';

/** Bereich „Vulkanwissen“; den Titel `nav.knowledge` setzt die übergeordnete Route. */
export const KNOWLEDGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./knowledge-overview-page').then((m) => m.KnowledgeOverviewPage),
  },
  {
    path: 'glossary',
    loadComponent: () => import('./glossary-page').then((m) => m.GlossaryPage),
  },
  {
    path: ':chapter',
    canMatch: [(_route, segments) => findChapter(segments[0].path) !== undefined],
    loadComponent: () => import('./knowledge-chapter-page').then((m) => m.KnowledgeChapterPage),
  },
  {
    path: '**',
    title: 'page.notFound' satisfies TranslationKey,
    loadComponent: () => import('../not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];
