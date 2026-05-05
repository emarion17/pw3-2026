import { Routes } from '@angular/router';
import { FilmeListaComponent } from './filme/filme-lista/filme-lista.component';
import { FilmeFormComponent } from './filme/filme-form/filme-form.component';
import { SalaListaComponent } from './sala/sala-lista/sala-lista.component';
import { SalaFormComponent } from './sala/sala-form/sala-form.component';
import { SessaoListaComponent } from './sessao/sessao-lista/sessao-lista.component';
import { SessaoFormComponent } from './sessao/sessao-form/sessao-form.component';
import { LugarListaComponent } from './lugar/lugar-lista/lugar-lista.component';
import { LugarFormComponent } from './lugar/lugar-form/lugar-form.component';

export const adminRoutes: Routes = [
  { path: 'filmes', component: FilmeListaComponent },
  { path: 'filmes/salva', component: FilmeFormComponent },
  { path: 'filmes/salva/:id', component: FilmeFormComponent },

  { path: 'salas', component: SalaListaComponent },
  { path: 'salas/salva', component: SalaFormComponent },
  { path: 'salas/salva/:id', component: SalaFormComponent },
  { path: 'salas/:salaId/sessoes', component: SessaoListaComponent },
  { path: 'salas/:salaId/lugares', component: LugarListaComponent },

  { path: 'sessao/salva', component: SessaoFormComponent },
  { path: 'lugar/novo', component: LugarFormComponent },
];
