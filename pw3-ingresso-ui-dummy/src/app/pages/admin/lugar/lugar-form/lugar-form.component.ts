import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Sala } from '../../../../core/models';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';

@Component({
  selector: 'app-lugar-form',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './lugar-form.component.html',
  styleUrl: './lugar-form.component.css'
})
export class LugarFormComponent implements OnInit {

  private router = inject(Router);
  private toaster = inject(ToastrService);
  private route = inject(ActivatedRoute);

  private salaId!: number;
  sala: Partial<Sala> = {};

  ngOnInit(): void {
    this.salaId = Number(this.route.snapshot.queryParamMap.get('salaId'));
    this.sala = { id: this.salaId, nome: 'Sala ' + this.salaId, preco: 19.99 };
  }

  save(): void {
    this.toaster.info('Registro gravado com sucesso', 'Sucesso');
    this.router.navigate([`/admin/salas/${this.sala.id}/lugares`]);
  }
}
