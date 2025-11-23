import { Routes } from '@angular/router';
import { Acceuil } from './components/acceuil/acceuil';
import { Gallery } from './components/gallery/gallery';
import { Menu } from './components/menu/menu';
import { Especes } from './components/especes/especes';
import { Admin } from './components/admin/admin';
import { Services } from './components/services/services';
import { Formulaire } from './components/formulaire/formulaire';
import { Dashboard } from './components/dashboard/dashboard';
import { Apropos } from './components/apropos/apropos';

export const routes: Routes = [
  { path: '', redirectTo: '/acceuil', pathMatch: 'full' },
  { path: 'acceuil', component: Acceuil },
  { path: 'menu', component: Menu },
  { path: 'protfolio', component: Gallery },
  { path: 'especes', component: Especes },
  {path: 'admin', component:Admin},
  {path: 'services', component:Services},
  {path: 'formulaire', component:Formulaire},
  {path: 'dashboard', component:Dashboard},
  {path:'apropos', component:Apropos},
  { path: '**', redirectTo: '/acceuil' }
];
