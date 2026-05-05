import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  frases: any = [
    "Siga os bons e aprenda com eles.",
    "O bom-senso vale mais do que muito conhecimento.",
    "O riso é a menor distância entre duas pessoas.",
    "Deixe de lado as preocupações e seja feliz.",
    "Realize o óbvio, pense no improvável e conquiste o impossível.",
    "Acredite em milagres, mas não dependa deles.",
    "A maior barreira para o sucesso é o medo do fracasso.",
  ];

  fechado: boolean = true;

  mensagem = '';

  biscoito = './assets/biscoito.png';

  abrir() {
    if (!this.fechado) {
      return;
    }
    this.biscoito = './assets/quebrado.png';
    let indice = Math.floor(Math.random() * this.frases.length);
    this.mensagem = this.frases[indice];
    this.fechado = false;
  }

}
