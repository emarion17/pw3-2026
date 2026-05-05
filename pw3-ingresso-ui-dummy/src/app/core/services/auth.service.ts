import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

/**
 * Represents the authenticated user payload stored in session.
 */
export interface UsuarioAutenticado {
  email: string;
  nome: string;
  token: string;
}

/**
 * Service responsible for managing user authentication state.
 *
 * Simulates a login flow with a hardcoded admin user (email: "admin", password: "admin").
 * Stores the authentication token and user data in localStorage so that the session
 * persists across page reloads. Exposes an observable stream (`usuarioLogado$`) that
 * components can subscribe to in order to reactively update the UI when the auth state changes.
 *
 * **Important:** This is a client-side simulation intended for development/demo purposes.
 * Replace with a real backend authentication flow before going to production.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly STORAGE_KEY = 'usuario_autenticado';
  private readonly TOKEN_KEY = 'auth_token';

  private usuarioLogadoSubject = new BehaviorSubject<UsuarioAutenticado | null>(this.getUsuarioDoStorage());

  /**
   * Observable that emits the currently authenticated user or null if no user is logged in.
   * Components should subscribe to this to reactively display authentication-dependent UI.
   */
  usuarioLogado$: Observable<UsuarioAutenticado | null> = this.usuarioLogadoSubject.asObservable();

  constructor(private router: Router) {}

  /**
   * Attempts to authenticate a user with the provided credentials.
   *
   * This method simulates a login by checking the credentials against a hardcoded
   * admin account (email: "admin", password: "admin"). On success, it generates a
   * fake JWT-like token, persists the user data in localStorage, and updates the
   * reactive authentication state.
   *
   * @param email - The email or username entered by the user.
   * @param senha - The password entered by the user.
   * @returns `true` if the credentials match the simulated admin user, `false` otherwise.
   */
  login(email: string, senha: string): boolean {
    if (email === 'admin' && senha === 'admin') {
      const token = this.gerarTokenFalso();
      const usuario: UsuarioAutenticado = {
        email: 'admin',
        nome: 'Administrador',
        token
      };

      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(usuario));
      localStorage.setItem(this.TOKEN_KEY, token);
      this.usuarioLogadoSubject.next(usuario);
      return true;
    }

    return false;
  }

  /**
   * Logs the current user out by clearing all stored authentication data
   * and navigating back to the login page.
   *
   * After calling this method, `isAutenticado()` will return false and
   * the `usuarioLogado$` observable will emit null.
   */
  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
    this.usuarioLogadoSubject.next(null);
    this.router.navigate(['/login']);
  }

  /**
   * Checks whether there is a currently authenticated user session.
   *
   * @returns `true` if a valid user object exists in localStorage, `false` otherwise.
   */
  isAutenticado(): boolean {
    return this.getUsuarioDoStorage() !== null;
  }

  /**
   * Retrieves the authentication token from localStorage.
   *
   * @returns The stored authentication token string, or `null` if no token is present.
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Returns the currently authenticated user data.
   *
   * @returns The `UsuarioAutenticado` object if logged in, or `null` if not authenticated.
   */
  getUsuarioLogado(): UsuarioAutenticado | null {
    return this.usuarioLogadoSubject.value;
  }

  /**
   * Reads the stored user object from localStorage.
   *
   * @returns The parsed `UsuarioAutenticado` object, or `null` if no data is stored
   *          or the stored data is invalid JSON.
   */
  private getUsuarioDoStorage(): UsuarioAutenticado | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      try {
        return JSON.parse(data) as UsuarioAutenticado;
      } catch {
        return null;
      }
    }
    return null;
  }

  /**
   * Generates a fake Base64-encoded token to simulate a JWT for development purposes.
   *
   * @returns A Base64-encoded string representing a mock authentication token.
   */
  private gerarTokenFalso(): string {
    const payload = {
      sub: 'admin',
      nome: 'Administrador',
      role: 'ADMIN',
      iat: Date.now()
    };
    return btoa(JSON.stringify(payload));
  }
}
