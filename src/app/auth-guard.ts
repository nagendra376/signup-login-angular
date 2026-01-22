import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const credentials = sessionStorage.getItem('credentials');
  const isLoggedIn = !!credentials && JSON.parse(credentials)[0]?.email;
  // Allow access to login and signup without login
  if (state.url === '/' || state.url === '/signup') {
    return true;
  }
  // Only allow /home if logged in
  if (state.url === '/home' && isLoggedIn) {
    return true;
  }
  // Otherwise, redirect to login
  return false;
};
