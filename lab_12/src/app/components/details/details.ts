import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../person';

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  standalone: false,
  styleUrls: ['./details.css']
})
export class DetailsComponent implements OnInit {
  person?: Person;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.person = this.personService.getOne(+id);
      }
    });
  }
}
