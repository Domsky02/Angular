import { Injectable } from '@angular/core';
import { Person } from './models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private readonly STORAGE_KEY = 'persons_data';

  constructor() { }

  getAll(): Person[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getOne(index: number): Person | undefined {
    const persons = this.getAll();
    return persons[index];
  }

  add(person: Person): void {
    const persons = this.getAll();
    persons.push(person);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(persons));
  }

  delete(index: number): void {
    const persons = this.getAll();
    if (index >= 0 && index < persons.length) {
      persons.splice(index, 1);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(persons));
    }
  }
}
