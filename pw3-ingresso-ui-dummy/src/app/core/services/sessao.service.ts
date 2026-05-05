import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Sessao } from '../models';
import { environment } from '../../../environments/environment';

/**
 * Service responsible for managing cinema session (sessão) data.
 *
 * Provides methods to list sessions by room, retrieve, create, update and delete sessions.
 * Currently uses mock data for development; HTTP calls are prepared for production.
 */
@Injectable({
  providedIn: 'root'
})
export class SessaoService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/sessoes';

  /**
   * Retrieves the list of sessions for a specific cinema room.
   *
   * @param salaId - The unique identifier of the room to list sessions for.
   * @returns An Observable emitting an array of Sessao objects.
   */
  listarPorSala(salaId: number): Observable<Sessao[]> {
    return of(this.mock);
  }

  private mock: Sessao[] = [
    { id: 1, horario: '11:00', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 },
    { id: 2, horario: '13:30', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 },
    { id: 3, horario: '17:00', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 }
  ];
}
