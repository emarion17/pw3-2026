import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContainerComponent } from '../../../../shared/components/container/container.component';

@Component({
  selector: 'app-sala-form',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, ContainerComponent],
  templateUrl: './sala-form.component.html',
  styleUrl: './sala-form.component.css'
})
export class SalaFormComponent {

  private router = inject(Router);
  private toaster = inject(ToastrService);

  save(): void {
    this.toaster.info('Registro gravado com sucesso', 'Sucesso');
    this.router.navigate(['/admin/salas']);
  }
}
