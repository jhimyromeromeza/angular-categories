import { Routes } from '@angular/router';
import { Home } from './shared/views/home/home';

const baseTitle = 'ACME Learning Center'

const PageNotFound = () => import('./shared/views/page-not-found/page-not-found').then(m => m.PageNotFound)

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    { path: 'home', component: Home, title: `${baseTitle} - Home`},
    {path: 'learning', loadChildren: () => import('./learning/presentation/views/learning.routes').then(m => m.learningRoutes)},
    {path: '**', loadComponent: PageNotFound, title: `${baseTitle} - Page not found`}
];
