import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Lugar } from '../models';
import { environment } from '../../../environments/environment';

/**
 * Service responsible for managing cinema seat (lugar) data.
 *
 * Provides methods to list seats by room, create and delete seats.
 * Currently uses mock data for development; HTTP calls are prepared for production.
 */
@Injectable({
  providedIn: 'root'
})
export class LugarService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/lugares';

  /**
   * Retrieves the list of seats for a specific cinema room, organized by row.
   *
   * @param salaId - The unique identifier of the room to list seats for.
   * @returns An Observable emitting a Map where keys are row letters and values are arrays of Lugar objects.
   */
  listarPorSala(salaId: number): Observable<Map<string, Lugar[]>> {
    const map = new Map<string, Lugar[]>();
    map.set('C', this.mockC);
    map.set('B', this.mockB);
    map.set('A', this.mockA);
    return of(map);
  }

  private mockC: Lugar[] = [
    { id: 21, fileira: 'C', posicao: 1 }, { id: 22, fileira: 'C', posicao: 2 },
    { id: 23, fileira: 'C', posicao: 3 }, { id: 24, fileira: 'C', posicao: 4 },
    { id: 25, fileira: 'C', posicao: 5 }, { id: 26, fileira: 'C', posicao: 6 },
    { id: 27, fileira: 'C', posicao: 7 }, { id: 28, fileira: 'C', posicao: 8 },
    { id: 29, fileira: 'C', posicao: 9 }, { id: 30, fileira: 'C', posicao: 10 }
  ];

  private mockB: Lugar[] = [
    { id: 11, fileira: 'B', posicao: 1 }, { id: 12, fileira: 'B', posicao: 2 },
    { id: 13, fileira: 'B', posicao: 3 }, { id: 14, fileira: 'B', posicao: 4 },
    { id: 15, fileira: 'B', posicao: 5 }, { id: 16, fileira: 'B', posicao: 6 },
    { id: 17, fileira: 'B', posicao: 7 }, { id: 18, fileira: 'B', posicao: 8 },
    { id: 19, fileira: 'B', posicao: 9 }, { id: 20, fileira: 'B', posicao: 10 }
  ];

  private mockA: Lugar[] = [
    { id: 1, fileira: 'A', posicao: 1 }, { id: 2, fileira: 'A', posicao: 2 },
    { id: 3, fileira: 'A', posicao: 3 }, { id: 4, fileira: 'A', posicao: 4 },
    { id: 5, fileira: 'A', posicao: 5 }, { id: 6, fileira: 'A', posicao: 6 },
    { id: 7, fileira: 'A', posicao: 7 }, { id: 8, fileira: 'A', posicao: 8 },
    { id: 9, fileira: 'A', posicao: 9 }, { id: 10, fileira: 'A', posicao: 10 }
  ];
}
