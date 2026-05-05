import { Injectable } from '@angular/core';
import { Carrinho } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  private readonly storageKey = 'carrinho_ingressos';
  private carrinho: Carrinho = { ingressos: [] };

  set(carrinho: Carrinho): void {
    this.carrinho = carrinho;
    localStorage.setItem(this.storageKey, JSON.stringify(carrinho));
  }

  get(): Carrinho {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      this.carrinho = JSON.parse(stored);
    }
    return this.carrinho;
  }

  clear(): void {
    this.carrinho = { ingressos: [] };
    localStorage.removeItem(this.storageKey);
  }
}
