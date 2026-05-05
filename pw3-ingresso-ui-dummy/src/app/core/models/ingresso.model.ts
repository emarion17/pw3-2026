import { Lugar } from './lugar.model';

export interface Ingresso {
  preco?: number;
  lugar?: Lugar;
  tipo?: string;
}
