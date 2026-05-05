import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Filme } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {
  private http = inject(HttpClient);
  private apiUrl: string = environment.apiUrl + '/filmes';

  listarEmCartaz(): Observable<Filme[]> {
    return of(this.mock);
  }

  private mock: Filme[] = [
    {id: 1, nome: 'Toy Story 5', duracao: 105, genero: 'ANIMACAO', classificacao: 'LIVRE', ano: 2026, capa: 'https://ingresso-a.akamaihd.net/prd/img/movie/toy-story-5/709f36bd-9b92-49ab-8046-677758834769.webp', diretor: 'Pete Docter', elenco: 'Tom Hanks, Tim Allen, Annie Potts, Tony Hale', descricao: 'Woody e Buzz embarcam em uma nova aventura que testa os limites da amizade e da imaginação.', avaliacao: 9.2 },
    {id: 2, nome: 'The Batman: Parte II', duracao: 160, genero: 'ACAO', classificacao: 'A14', ano: 2026, capa: 'https://m.media-amazon.com/images/M/MV5BOTkwOTZlNWEtN2YxMS00MzY0LWExMzItN2RjMzYzZjFkZGJlXkEyXkFqcGc@._V1_.jpg', diretor: 'Matt Reeves', elenco: 'Robert Pattinson, Zoë Kravitz, Jeffrey Wright, Colin Farrell', descricao: 'Batman continua sua luta para limpar Gotham enquanto enfrenta novas ameaças e dilemas morais mais sombrios que nunca.', avaliacao: 9.0 }
  ];
}
