import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Popup } from '../popup/popup';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sign-up',
  imports: [RouterLink, ReactiveFormsModule, CommonModule, Popup],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp implements OnInit {

  credentials:any = [];
  password:any = null;
  show = false;
  isPopupVisible = false;

  ngOnInit(): void {
      this.password = 'password';

  }

  constructor(private router: Router, private toastr: ToastrService) {}

  signup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  onSubmit(){
    if(this.signup.invalid){
      this.signup.markAllAsTouched();
      this.toastr.error('Please fill all required fields correctly.', 'Error');
      return;
    }
    this.credentials.push(this.signup.value);
    sessionStorage.setItem('credentials',JSON.stringify(this.credentials));
    this.isPopupVisible = true;
    this.toastr.success('Signup successful!', 'Success');

  }
  
  hidePopup() {
    this.isPopupVisible = false;
    this.router.navigate(['/home']); 
    this.toastr.success('Navigation successful!', 'Success');

  }

onClick() {
  console.log('Button clicked');
  this.show = !this.show; 
  this.password = this.show ? 'text' : 'password'; 
  console.log('Show:', this.show);
    this.toastr.info(this.show ? 'Password is visible' : 'Password is hidden');
}

}
