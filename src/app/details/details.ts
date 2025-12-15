import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person, PersonService } from '../person.service';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink],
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
