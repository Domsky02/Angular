import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: false,
  template: `<h2>404 - Nie znaleziono strony</h2><a routerLink="">Wróć</a>`
})
export class NotFoundComponent {}
