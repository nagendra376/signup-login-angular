import { Component, EventEmitter, Output  } from '@angular/core';

@Component({
  selector: 'app-popup',
  imports: [],
  templateUrl: './popup.html',
  styleUrl: './popup.css'
})
export class Popup {

  formData:any;

  @Output() close = new EventEmitter<void>();

  closePopup() {
	this.close.emit();
  }

  ngOnInit(){
    this.formData = JSON.parse(localStorage.getItem('formData') || '{}');
  }
 

}
