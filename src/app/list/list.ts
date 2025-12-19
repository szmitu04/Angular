import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person, PersonService } from '../person.service';
import {MatListModule} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, MatListModule, MatButtonModule],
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
