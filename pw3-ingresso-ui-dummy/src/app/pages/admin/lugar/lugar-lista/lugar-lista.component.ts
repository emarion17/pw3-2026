import { Component, inject, OnInit } from '@angular/core';
import { Lugar, Sala } from '../../../../core/models';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';
import { AssentoComponent } from '../../../../shared/components/assento/assento.component';

@Component({
  selector: 'app-lugar-lista',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, ContainerComponent, AssentoComponent],
  templateUrl: './lugar-lista.component.html',
  styleUrl: './lugar-lista.component.css'
})
export class LugarListaComponent implements OnInit {

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  lugaresMap = new Map<string, Lugar[]>();
  salaId!: number;
  sala: Partial<Sala> = {};

  ngOnInit(): void {
    this.lugaresMap.set('C', [
      { id: 11, fileira: 'C', posicao: 1 }, { id: 12, fileira: 'C', posicao: 2 },
      { id: 13, fileira: 'C', posicao: 3 }, { id: 14, fileira: 'C', posicao: 4 },
      { id: 15, fileira: 'C', posicao: 5 }, { id: 16, fileira: 'C', posicao: 6 },
      { id: 17, fileira: 'C', posicao: 7 }, { id: 18, fileira: 'C', posicao: 8 },
      { id: 19, fileira: 'C', posicao: 9 }, { id: 20, fileira: 'C', posicao: 10 }
    ]);
    this.lugaresMap.set('B', [
      { id: 11, fileira: 'B', posicao: 1 }, { id: 12, fileira: 'B', posicao: 2 },
      { id: 13, fileira: 'B', posicao: 3 }, { id: 14, fileira: 'B', posicao: 4 },
      { id: 15, fileira: 'B', posicao: 5 }, { id: 16, fileira: 'B', posicao: 6 },
      { id: 17, fileira: 'B', posicao: 7 }, { id: 18, fileira: 'B', posicao: 8 },
      { id: 19, fileira: 'B', posicao: 9 }, { id: 20, fileira: 'B', posicao: 10 }
    ]);
    this.lugaresMap.set('A', [
      { id: 1, fileira: 'A', posicao: 1 }, { id: 2, fileira: 'A', posicao: 2 },
      { id: 3, fileira: 'A', posicao: 3 }, { id: 4, fileira: 'A', posicao: 4 },
      { id: 5, fileira: 'A', posicao: 5 }, { id: 6, fileira: 'A', posicao: 6 },
      { id: 7, fileira: 'A', posicao: 7 }, { id: 8, fileira: 'A', posicao: 8 },
      { id: 9, fileira: 'A', posicao: 9 }, { id: 10, fileira: 'A', posicao: 10 }
    ]);
    this.salaId = Number(this.route.snapshot.paramMap.get('salaId'));
    this.sala = { id: this.salaId, nome: 'Sala ' + this.salaId, preco: 19.99 };
  }

  new(): void {
    this.router.navigate(['/admin/lugar/novo'], { queryParams: { salaId: this.salaId } });
  }
}
