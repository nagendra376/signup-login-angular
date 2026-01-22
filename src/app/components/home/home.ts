import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  userData:any = [];

  constructor() {
    const storedData = sessionStorage.getItem('credentials');
    if (storedData) {
      this.userData = JSON.parse(storedData);
    }
    console.log(this.userData);
  }

}
