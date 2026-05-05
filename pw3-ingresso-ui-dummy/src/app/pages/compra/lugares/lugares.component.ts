import { Component, OnInit, inject } from '@angular/core';
import { Lugar, Ingresso, Carrinho } from '../../../core/models';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../../core/services/carrinho.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ContainerComponent } from '../../../shared/components/container/container.component';
import { AssentoComponent } from '../../../shared/components/assento/assento.component';

@Component({
  selector: 'app-lugares',
  standalone: true,
  imports: [FormsModule, CommonModule, MatButtonModule, ContainerComponent, AssentoComponent],
  templateUrl: './lugares.component.html',
  styleUrl: './lugares.component.css'
})
export class LugaresComponent implements OnInit {

  carrinho: Carrinho = { ingressos: [] };
  lugaresMap = new Map<string, Lugar[]>();

  carrinhoService = inject(CarrinhoService);
  router = inject(Router);

  ngOnInit(): void {
    const stored = this.carrinhoService.get();
    if (stored.ingressos.length === 0) {
      this.carrinho.sessao = {
        id: 1, horario: '11:00',
        sala: { id: 1, nome: 'Sala 1' },
        filme: { id: 1, nome: 'Superman Legacy', duracao: 130, imagem: 'https://ingresso-a.akamaihd.net/prd/img/movie/superman/a396d4f6-5dc4-4eca-a40e-18bcc52abe05.webp' },
        preco: 19.99
      };
    } else {
      this.carrinho = stored;
    }

    this.lugaresMap.set('C', [
      { id: 21, fileira: 'C', posicao: 1, disponivel: true },
      { id: 22, fileira: 'C', posicao: 2, disponivel: true },
      { id: 23, fileira: 'C', posicao: 3, disponivel: false },
      { id: 24, fileira: 'C', posicao: 4, disponivel: false },
      { id: 25, fileira: 'C', posicao: 5, disponivel: true },
      { id: 26, fileira: 'C', posicao: 6, disponivel: false },
      { id: 27, fileira: 'C', posicao: 7, disponivel: true },
      { id: 28, fileira: 'C', posicao: 8, disponivel: false },
      { id: 29, fileira: 'C', posicao: 9, disponivel: false },
      { id: 30, fileira: 'C', posicao: 10, disponivel: false }
    ]);
    this.lugaresMap.set('B', [
      { id: 11, fileira: 'B', posicao: 1, disponivel: true },
      { id: 12, fileira: 'B', posicao: 2, disponivel: false },
      { id: 13, fileira: 'B', posicao: 3, disponivel: true },
      { id: 14, fileira: 'B', posicao: 4, disponivel: false },
      { id: 15, fileira: 'B', posicao: 5, disponivel: true },
      { id: 16, fileira: 'B', posicao: 6, disponivel: false },
      { id: 17, fileira: 'B', posicao: 7, disponivel: true },
      { id: 18, fileira: 'B', posicao: 8, disponivel: false },
      { id: 19, fileira: 'B', posicao: 9, disponivel: true },
      { id: 20, fileira: 'B', posicao: 10, disponivel: false }
    ]);
    this.lugaresMap.set('A', [
      { id: 1, fileira: 'A', posicao: 1, disponivel: false },
      { id: 2, fileira: 'A', posicao: 2, disponivel: false },
      { id: 3, fileira: 'A', posicao: 3, disponivel: true },
      { id: 4, fileira: 'A', posicao: 4, disponivel: true },
      { id: 5, fileira: 'A', posicao: 5, disponivel: false },
      { id: 6, fileira: 'A', posicao: 6, disponivel: false },
      { id: 7, fileira: 'A', posicao: 7, disponivel: true },
      { id: 8, fileira: 'A', posicao: 8, disponivel: true },
      { id: 9, fileira: 'A', posicao: 9, disponivel: true },
      { id: 10, fileira: 'A', posicao: 10, disponivel: true }
    ]);
  }

  isMarcado(lugarSelecionado: Lugar): boolean {
    return this.obterIndiceIngresso(lugarSelecionado) > -1;
  }

  private obterIndiceIngresso(lugarSelecionado: Lugar): number {
    return this.carrinho.ingressos.findIndex(i => i.lugar?.id === lugarSelecionado.id);
  }

  marcar(lugarSelecionado: Lugar): void {
    if (!lugarSelecionado.disponivel) return;
    const index = this.obterIndiceIngresso(lugarSelecionado);
    if (index === -1) {
      this.carrinho.ingressos.push({ lugar: lugarSelecionado, preco: this.carrinho.sessao?.preco });
    } else {
      this.carrinho.ingressos.splice(index, 1);
    }
  }

  finalizar(): void {
    this.carrinhoService.set(this.carrinho);
    this.router.navigate(['/pagamento']);
  }

  atualizarPreco(ingresso: Ingresso): void {
    ingresso.preco = this.carrinho.sessao?.preco ?? 0;
    if (ingresso.tipo === 'ESTUDANTE') {
      ingresso.preco = ingresso.preco / 2;
    } else if (ingresso.tipo === 'BANCO') {
      ingresso.preco = ingresso.preco - 5;
    }
  }
}
