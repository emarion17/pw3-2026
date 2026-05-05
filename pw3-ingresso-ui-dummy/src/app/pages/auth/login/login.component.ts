import { Component, inject, OnInit } from '@angular/core';
import { BannerComponent } from '../../../shared/components/banner/banner.component';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [BannerComponent, MatCardModule, MatFormFieldModule, MatLabel,
    MatInputModule, ReactiveFormsModule, MatButtonModule, RouterModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private toastr = inject(ToastrService);

  loginForm!: FormGroup;

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: [null, [Validators.required]],
      senha: [null, Validators.required]
    });
  }

  /**
   * Handles the login form submission.
   *
   * Validates the form, then delegates authentication to {@link AuthService#login}.
   * On success, displays a welcome toast notification and redirects the user to the
   * return URL (if one was provided via query parameters) or to the home page.
   * On failure, displays an error toast informing the user that the credentials are invalid.
   */
  login() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const senha = this.loginForm.value.senha;

      const sucesso = this.authService.login(email, senha);

      if (sucesso) {
        this.toastr.success('Bem-vindo, Administrador!', 'Login realizado');
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
        this.router.navigateByUrl(returnUrl);
      } else {
        this.toastr.error('E-mail ou senha inválidos.', 'Erro no login');
      }
    }
  }
}
