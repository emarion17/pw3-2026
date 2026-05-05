import { Component, Input, OnInit, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Filme } from '../../../core/models';
import { CardFilmeComponent } from '../card-filme/card-filme.component';
import { ContainerComponent } from '../container/container.component';
import { FilmeService } from '../../../core/services/filme.service';

@Component({
  selector: 'app-em-cartaz',
  standalone: true,
  imports: [CardFilmeComponent, ContainerComponent, NgTemplateOutlet],
  templateUrl: './em-cartaz.component.html',
  styleUrl: './em-cartaz.component.css'
})
export class EmCartazComponent implements OnInit {

  private filmeService = inject(FilmeService);

  filmes: Filme[] = [];

  ngOnInit(): void {
    this.filmeService.listarEmCartaz().subscribe(res => this.filmes = res);
  }
}
