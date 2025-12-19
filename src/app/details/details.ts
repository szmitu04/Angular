import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person, PersonService } from '../person.service';
import {MatDividerModule} from '@angular/material/divider';
import {MatListModule} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, MatListModule, MatDividerModule, MatButtonModule],
  templateUrl: './details.html'
})
export class DetailsComponent implements OnInit {

  person: Person | null = null;
  index: number = -1;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.index = Number(params['id']);
      this.person = this.personService.getByIndex(this.index);
    });
  }
}
