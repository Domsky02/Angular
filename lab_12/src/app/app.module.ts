import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';     // Potrzebne do formularzy
import { RouterModule } from '@angular/router';   // Potrzebne do routingu

import { AppComponent } from './app'; // lub './app.component' zależnie od pliku
import { routes } from './app.routes';
import { PersonService } from './person';

// Import komponentów
import { ListComponent } from './components/list/list';
import { DetailsComponent } from './components/details/details';
import { AddPersonComponent } from './components/add-person/add-person';
import { NotFoundComponent } from './components/not-found/not-found';

@NgModule({
  declarations: [
    AppComponent,
    ListComponent,
    DetailsComponent,
    AddPersonComponent,
    NotFoundComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes) // Konfiguracja routingu
  ],
  providers: [PersonService],
  bootstrap: [AppComponent]
})
export class AppModule { }
