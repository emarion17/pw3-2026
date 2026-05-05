import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../shared/components/container/container.component';

@Component({
  selector: 'app-confirmacao',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './confirmacao.component.html',
  styleUrl: './confirmacao.component.css'
})
export class ConfirmacaoComponent implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);

  order: any;
  paymentMethod: string = '';
  showPixCode: boolean = false;
  showBoleto: boolean = false;

  ngOnInit(): void {
    this.order = {
      id: 'ORD' + Math.floor(Math.random() * 1000000),
      date: new Date().toLocaleDateString(),
      items: [
        { name: 'Superman Legacy', price: 30.00, quantity: 1 },
        { name: 'Como Treinar o seu Dragão', price: 25.00, quantity: 2 }
      ],
      subtotal: 80.00, fees: 2.50, total: 82.50,
      paymentMethod: this.route.snapshot.queryParamMap.get('method') || 'credit'
    };
    this.paymentMethod = this.order.paymentMethod;
    this.showPixCode = this.paymentMethod === 'pix';
    this.showBoleto = this.paymentMethod === 'boleto';
  }

  printOrder(): void { window.print(); }

  backToHome(): void { this.router.navigate(['/filmes/em-cartaz']); }

  getPaymentMethodName(method: string): string {
    switch (method) {
      case 'credit': return 'Cartão de Crédito';
      case 'debit': return 'Cartão de Débito';
      case 'pix': return 'Pix';
      case 'boleto': return 'Boleto Bancário';
      default: return method;
    }
  }

  getDueDate(): Date {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date;
  }

  copyPixCode(): void {
    const pixCode = document.querySelector('.pix-code')?.textContent;
    if (pixCode) {
      navigator.clipboard.writeText(pixCode)
        .then(() => alert('Código Pix copiado para a área de transferência!'))
        .catch(err => console.error('Falha ao copiar código:', err));
    }
  }
}
