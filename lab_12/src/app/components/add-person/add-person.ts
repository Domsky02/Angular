import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Person } from '../../models/person.model'; // sprawdź czy ścieżka pasuje
import { PersonService } from '../../person';      // import serwisu z app/person.ts

@Component({
  selector: 'app-add-person',
  templateUrl: './add-person.html',
  standalone: false,
  styleUrls: ['./add-person.css']
})
export class AddPersonComponent {
  person: Person = {
    address: {}
  };

  constructor(
    private personService: PersonService,
    private router: Router
  ) {}

  save(): void {
    this.personService.add(this.person);
    this.router.navigate(['/']); // Wróć do listy
  }
}
