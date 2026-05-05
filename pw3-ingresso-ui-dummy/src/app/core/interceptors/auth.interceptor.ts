import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * HTTP interceptor that attaches the authentication token to every outgoing request.
 *
 * Reads the current token from the {@link AuthService}. If a token is available,
 * the interceptor clones the request and appends an `Authorization: Bearer <token>`
 * header. If no token is found, the request passes through unmodified.
 *
 * @param req - The outgoing HTTP request to potentially modify.
 * @param next - The next handler in the interceptor chain.
 * @returns An observable of the HTTP event stream, forwarding the (possibly modified) request.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedReq);
  }

  return next(req);
};
