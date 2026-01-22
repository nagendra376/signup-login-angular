import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;

  constructor(private router: Router, private toastr: ToastrService) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
    this.toastr.info(this.showPassword ? 'Password is visible' : 'Password is hidden');
  }

  onLogin(event: Event) {
    event.preventDefault();
    const storedCredentials = sessionStorage.getItem('credentials');
    if (storedCredentials) {
      const loginCredentials = JSON.parse(storedCredentials);
      if (
        this.email === loginCredentials[0].email &&
        this.password === loginCredentials[0].password
      ) {
        this.router.navigate(['/home']);
      }
    } else {
      this.toastr.error('Enter valid credentials', 'error');
    }
  }
}

