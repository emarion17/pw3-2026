import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable, shareReplay, of } from 'rxjs';
import { UnidadeFederativa } from '../models';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UnidadeFederativaService {
  private http = inject(HttpClient);
  private apiUrl: string = environment.apiUrl;
  private cache$?: Observable<UnidadeFederativa[]>;

  listar(): Observable<UnidadeFederativa[]> {
    if (!this.cache$) {
      this.cache$ = this.requestEstadosMock().pipe(shareReplay(1));
    }
    return this.cache$;
  }

  private requestEstados(): Observable<UnidadeFederativa[]> {
    return this.http.get<UnidadeFederativa[]>(`${this.apiUrl}/estados`);
  }

  private estadosMock: UnidadeFederativa[] = [
    {id: 1, sigla: 'SP', nome: 'São Paulo' },
    {id: 2, sigla: 'RJ', nome: 'Rio de Janeiro' },
    {id: 3, sigla: 'MG', nome: 'Minas Gerais' }
  ];

  requestEstadosMock() {
    return of(this.estadosMock);
  }
}
