import { Routes } from '@angular/router';
import { ListaProdutos } from './components/lista-produtos/lista-produtos';
import { DetalheProduto } from './components/detalhe-produto/detalhe-produto';

export const routes: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ListaProdutos },
  { path: 'produtos/:id', component: DetalheProduto }
];