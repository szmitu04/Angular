import { Component, signal  } from '@angular/core';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-list',
  imports: [NgFor],
  standalone: true,
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
})
export class ListComponent {
// sygnał przechowujący aktualny tekst z inputa
  newItem = signal('');

  // sygnał przechowujący listę dodanych elementów
  items = signal<string[]>([]);

  // obsługa wpisywania do inputa
  updateInput(value: string) {
    this.newItem.set(value);
  }

  // dodanie elementu do listy
  addItem() {
    const text = this.newItem().trim();
    if (!text) return;

    this.items.set([...this.items(), text]);
    this.newItem.set('');
  }

  // usuwanie elementu z listy po indeksie
  removeItem(index: number) {
    this.items.set(this.items().filter((_, i) => i !== index));
  }
}
