import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ListComponent} from './list/list.component';
import {RandomComponent} from './random/random.component';
//import {generate} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListComponent, RandomComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Lab11');
  protected readonly message = signal('Zmiana z punktu 3');
  //protected readonly generate = generate;

  number() {
    return "";
  }
}
