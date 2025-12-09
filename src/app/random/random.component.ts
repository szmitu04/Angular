import { Component, Input, signal } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  templateUrl: './random.component.html',
  styleUrls: ['./random.component.css']
})
export class RandomComponent {

  @Input() max = 10;  // domyślnie 10

  number = signal(0);
  message = signal('');

  constructor(private random: RandomService) {}

  generate() {
    const value = this.random.getRandomNumber(this.max);
    this.number.set(value);

    if (value <= 0.5 * this.max) {
      this.message.set('Liczba w górnej połowie zakresu');
    } else {
      this.message.set('Liczba w dolnej połowie zakresu');
    }
  }

  isLowerHalf() {
    return this.number() <= this.max * 0.5;
  }
}
