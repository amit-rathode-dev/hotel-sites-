import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
 lat = 19.0760;  
  lng = 72.8777;  

  getDirection() {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${this.lat},${this.lng}`,
      '_blank'
    );
  }
  openShopDirections() {
  const lat = 18.5074;
  const lng = 73.8077;

  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
    '_blank'
  );
}

}
