import { Component, inject, OnInit } from '@angular/core';
import { Carrinho } from '../../../core/models';
import { CommonModule } from '@angular/common';
import { CarrinhoService } from '../../../core/services/carrinho.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../shared/components/container/container.component';

@Component({
  selector: 'app-pagamento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './pagamento.component.html',
  styleUrl: './pagamento.component.css'
})
export class PagamentoComponent implements OnInit {

  private router = inject(Router);
  carrinhoService = inject(CarrinhoService);
  carrinho: Partial<Carrinho> = {};
  total: number = 0.0;

  paymentForm: FormGroup;
  paymentMethod: string = 'credit';
  showCardForm: boolean = true;
  showPixInfo: boolean = false;
  showBoletoInfo: boolean = false;

  constructor(private fb: FormBuilder) {
    this.paymentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      cardExpiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)]],
      cardCvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
      installments: ['1', Validators.required]
    });
  }

  ngOnInit(): void {
    this.carrinho = this.carrinhoService.get();
    this.total = this.carrinho.ingressos?.reduce((soma, item) => soma + (item.preco ?? 0), 0)!;
  }

  selectPaymentMethod(method: string): void {
    this.paymentMethod = method;
    this.showCardForm = method === 'credit' || method === 'debit';
    this.showPixInfo = method === 'pix';
    this.showBoletoInfo = method === 'boleto';
  }

  finalizar(): void {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }
    this.carrinhoService.clear();
    this.carrinho = {};
    this.total = 0.0;
    this.router.navigate(['/confirmacao'], {
      queryParams: { method: this.paymentMethod, total: this.total }
    });
  }
}
