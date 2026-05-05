import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Sessao, Sala } from '../../../../core/models';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';

@Component({
  selector: 'app-sessao-lista',
  standalone: true,
  imports: [RouterModule, CommonModule, MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './sessao-lista.component.html',
  styleUrl: './sessao-lista.component.css'
})
export class SessaoListaComponent implements OnInit {

  private toaster = inject(ToastrService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  sessoes: Sessao[] = [];
  salaId!: number;
  sala: Partial<Sala> = {};

  ngOnInit(): void {
    this.sessoes = [
      { id: 1, horario: '11:00', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 },
      { id: 2, horario: '13:30', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 },
      { id: 3, horario: '17:00', filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 39.99 }
    ];
    this.salaId = Number(this.route.snapshot.paramMap.get('salaId'));
    this.sala = { id: this.salaId, nome: 'Sala ' + this.salaId, preco: 19.99 };
  }

  delete(id: number | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir esta sessão?')) {
      this.toaster.info('Registro excluído com sucesso', 'Sucesso');
    }
  }

  edit(id: number | undefined): void {
    if (id) this.router.navigate(['/admin/filmes/salva', id]);
  }

  new(): void {
    this.router.navigate(['/admin/sessao/salva'], { queryParams: { salaId: this.salaId } });
  }
}
