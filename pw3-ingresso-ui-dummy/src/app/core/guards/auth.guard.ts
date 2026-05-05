import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Route guard that protects routes by verifying that the user is authenticated.
 *
 * Injects the {@link AuthService} to check the current authentication state.
 * If the user is not authenticated, the guard redirects them to the `/login` page
 * and denies access to the requested route. Otherwise, access is granted.
 *
 * @param route - The activated route snapshot being navigated to.
 * @param state - The router state snapshot at the time of navigation.
 * @returns `true` if the user is authenticated and allowed to proceed; `false` otherwise
 *          (with an automatic redirect to `/login`).
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAutenticado()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
