import { Component, OnInit } from '@angular/core';
import { Filme, Sessao } from '../../core/models';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../shared/components/container/container.component';

@Component({
  selector: 'app-detalhes',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './detalhes.component.html',
  styleUrl: './detalhes.component.css'
})
export class DetalhesComponent implements OnInit {

  filme: Partial<Filme> = {};
  sessoes: Sessao[] = [];

  ngOnInit(): void {
    this.filme = {
      id: 1, nome: 'Superman Legacy', duracao: 130, genero: 'Ação', preco: 39.99,
      classificacao: 'Não recomendado para menores de 14 anos', ano: 2025,
      imagem: 'https://ingresso-a.akamaihd.net/prd/img/movie/superman/a396d4f6-5dc4-4eca-a40e-18bcc52abe05.webp',
      diretor: 'James Gunn',
      elenco: 'David Corenswet, Rachel Brosnahan, Nicholas Hoult',
      descricao: 'O universo DC imaginado do zero com uma mistura singular de ação épica, humor e emoção.',
      avaliacao: 7.6
    };
    this.sessoes = [
      { id: 1, horario: '11:00', sala: { id: 1, nome: 'Sala 1' }, filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 19.99 },
      { id: 2, horario: '13:30', sala: { id: 1, nome: 'Sala 1' }, filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 19.99 },
      { id: 3, horario: '17:00', sala: { id: 1, nome: 'Sala 1' }, filme: { id: 1, nome: 'Superman Legacy', duracao: 130 }, preco: 19.99 }
    ];
  }
}
