import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { SignUp } from './components/sign-up/sign-up';
import { Home } from './components/home/home';
import { authGuard } from './auth-guard';


export const routes: Routes = [
    { path: '', component: Login, canActivate:[authGuard] },
    { path: 'signup', component: SignUp, canActivate:[authGuard] },
    { path: 'home', component: Home, canActivate:[authGuard] }

];
