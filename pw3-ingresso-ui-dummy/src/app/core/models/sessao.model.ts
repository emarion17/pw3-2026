import { Filme } from './filme.model';
import { Sala } from './sala.model';

export interface Sessao {
  id: number;
  horario: string;
  filme: Filme;
  sala?: Sala;
  preco: number;
}
