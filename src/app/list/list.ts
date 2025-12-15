import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person, PersonService } from '../person.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list.html'
})
export class ListComponent implements OnInit {

  people: Person[] = [];

  constructor(private personService: PersonService) {}

  ngOnInit() {
    this.people = this.personService.getAll();
  }

  delete(index: number) {
    this.personService.delete(index);
    this.people = this.personService.getAll();
  }
}
