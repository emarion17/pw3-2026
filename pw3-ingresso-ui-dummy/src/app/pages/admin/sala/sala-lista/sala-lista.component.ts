import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Sala } from '../../../../core/models';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';

@Component({
  selector: 'app-sala-lista',
  standalone: true,
  imports: [RouterModule, CommonModule, MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './sala-lista.component.html',
  styleUrl: './sala-lista.component.css'
})
export class SalaListaComponent implements OnInit {

  private toaster = inject(ToastrService);
  private router = inject(Router);

  salas: Sala[] = [];

  ngOnInit(): void {
    this.salas = [
      { id: 1, nome: 'Sala 1', preco: 9.99 },
      { id: 2, nome: 'Sala 2', preco: 9.99 },
      { id: 3, nome: 'Sala 3', preco: 14.99 }
    ];
  }

  delete(id: number | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir esta sala?')) {
      this.toaster.info('Registro excluído com sucesso', 'Sucesso');
    }
  }

  edit(id: number | undefined): void {
    if (id) this.router.navigate(['/admin/salas/salva', id]);
  }
}
