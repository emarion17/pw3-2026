import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { CadastroUsuarioComponent } from './pages/auth/cadastro-usuario/cadastro-usuario.component';
import { EmCartazComponent } from './shared/components/em-cartaz/em-cartaz.component';
import { DetalhesComponent } from './pages/filme/detalhes.component';
import { LugaresComponent } from './pages/compra/lugares/lugares.component';
import { PagamentoComponent } from './pages/compra/pagamento/pagamento.component';
import { ConfirmacaoComponent } from './pages/compra/confirmacao/confirmacao.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'cadastro-usuario', component: CadastroUsuarioComponent },

    { path: 'filmes/em-cartaz', component: EmCartazComponent },
    { path: 'filmes/:id/detalhes', component: DetalhesComponent },

    { path: 'sessao/:id/lugares', component: LugaresComponent, canActivate: [authGuard] },
    { path: 'pagamento', component: PagamentoComponent, canActivate: [authGuard] },
    { path: 'confirmacao', component: ConfirmacaoComponent, canActivate: [authGuard] },

    {
        path: 'admin',
        canActivate: [authGuard],
        loadChildren: () => import('./pages/admin/admin.routes').then(m => m.adminRoutes)
    },

    { path: '**', redirectTo: '' }
];
