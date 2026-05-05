import { Component, OnInit, inject } from '@angular/core';
import { Filme } from '../../../../core/models';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';
import { BannerComponent } from '../../../../shared/components/banner/banner.component';

@Component({
  selector: 'app-filme-lista',
  standalone: true,
  imports: [RouterModule, CommonModule, MatButtonModule, MatIconModule, ContainerComponent, BannerComponent],
  templateUrl: './filme-lista.component.html',
  styleUrl: './filme-lista.component.css'
})
export class FilmeListaComponent implements OnInit {

  private toaster = inject(ToastrService);
  private router = inject(Router);

  filmes: Filme[] = [];

  ngOnInit(): void {
    this.filmes = [
      { id: 1, nome: 'Superman Legacy', duracao: 130, genero: 'Ação', preco: 30.0 },
      { id: 2, nome: 'Quarteto Fantástico: Primeiros Passos', duracao: 115, genero: 'Ação', preco: 30.0 },
      { id: 3, nome: 'Como Treinar o seu Dragão', duracao: 127, genero: 'Aventura', preco: 25.0 }
    ];
  }

  delete(id: number | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir este filme?')) {
      this.toaster.info('Registro excluído com sucesso', 'Sucesso');
    }
  }

  edit(id: number | undefined): void {
    if (id) this.router.navigate(['/admin/filmes/salva', id]);
  }
}
