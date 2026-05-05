import { Sessao } from './sessao.model';
import { Ingresso } from './ingresso.model';

export interface Carrinho {
  sessao?: Sessao;
  ingressos: Ingresso[];
}
