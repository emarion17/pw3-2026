import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { AuthService, UsuarioAutenticado } from '../../../core/services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatCardModule, MatToolbarModule, MatButtonModule, MatMenuModule, RouterModule, AsyncPipe, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  private authService = inject(AuthService);

  usuarioLogado$!: Observable<UsuarioAutenticado | null>;

  ngOnInit(): void {
    this.usuarioLogado$ = this.authService.usuarioLogado$;
  }

  /**
   * Logs the current user out by delegating to {@link AuthService#logout}.
   *
   * Clears the stored authentication data and redirects the user to the login page.
   * The header will reactively update to show the logged-out state.
   */
  logout(): void {
    this.authService.logout();
  }
}
