import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Sala } from '../models';
import { environment } from '../../../environments/environment';

/**
 * Service responsible for managing cinema room (sala) data.
 *
 * Provides methods to list, retrieve, create, update and delete rooms.
 * Currently uses mock data for development; HTTP calls are prepared for production.
 */
@Injectable({
  providedIn: 'root'
})
export class SalaService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/salas';

  /**
   * Retrieves the list of all cinema rooms.
   *
   * @returns An Observable emitting an array of Sala objects.
   */
  listar(): Observable<Sala[]> {
    return of(this.mock);
  }

  private mock: Sala[] = [
    { id: 1, nome: 'Sala 1', preco: 9.99 },
    { id: 2, nome: 'Sala 2', preco: 9.99 },
    { id: 3, nome: 'Sala 3', preco: 14.99 }
  ];
}
