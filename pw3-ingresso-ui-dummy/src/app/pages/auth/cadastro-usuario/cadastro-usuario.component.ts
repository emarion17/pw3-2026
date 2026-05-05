import { Component, inject } from '@angular/core';
import { BannerComponent } from '../../../shared/components/banner/banner.component';
import { PessoaUsuaria } from '../../../core/models';
import { FormBaseComponent } from '../../../shared/components/form-base/form-base.component';
import { FormularioService } from '../../../core/services/formulario.service';

@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [BannerComponent, FormBaseComponent],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.css'
})
export class CadastroUsuarioComponent {

  private formularioService = inject(FormularioService);

  cadastrar() {
    const formCadastro = this.formularioService.getCadastro();
    if (formCadastro?.valid) {
      const novoCadastro = formCadastro.getRawValue() as PessoaUsuaria;
      console.log(novoCadastro);
    }
  }
}
