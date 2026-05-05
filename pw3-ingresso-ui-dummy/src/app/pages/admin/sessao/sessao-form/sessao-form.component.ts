import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Filme, Sala } from '../../../../core/models';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';

@Component({
  selector: 'app-sessao-form',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './sessao-form.component.html',
  styleUrl: './sessao-form.component.css'
})
export class SessaoFormComponent implements OnInit {

  private router = inject(Router);
  private toaster = inject(ToastrService);
  private route = inject(ActivatedRoute);

  filmes: Filme[] = [];
  private salaId!: number;
  sala: Partial<Sala> = {};

  ngOnInit(): void {
    this.filmes = [
      { id: 1, nome: 'O Grande Ato', duracao: 120, genero: 'Drama', preco: 19.99 },
      { id: 2, nome: 'Aventura nas Estrelas', duracao: 145, genero: 'Ficção Científica', preco: 24.5 },
      { id: 3, nome: 'Risos em Família', duracao: 95, genero: 'Comédia', preco: 14.0 }
    ];
    this.salaId = Number(this.route.snapshot.queryParamMap.get('salaId'));
    this.sala = { id: this.salaId, nome: 'Sala ' + this.salaId, preco: 19.99 };
  }

  save(): void {
    this.toaster.info('Registro gravado com sucesso', 'Sucesso');
    this.router.navigate([`/admin/salas/${this.sala.id}/sessoes`]);
  }
}
