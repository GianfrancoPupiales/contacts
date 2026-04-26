import { Component } from '@angular/core';
import { ContactListComponent } from './components/contact-list/contact-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactListComponent],
  template: '<app-contact-list />',
  styles: [':host { display: block; min-height: 100vh; }'],
})
export class AppComponent {}
