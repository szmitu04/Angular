import { Injectable } from '@angular/core';

export interface Person {
  firstName?: string;
  familyName?: string;
  age?: number;
  address: {
    city?: string;
    street?: string;
    postCode?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  private storageKey = 'people';

  getAll(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  getByIndex(index: number): Person | null {
    const people = this.getAll();
    return people[index] ?? null;
  }

  add(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.storageKey, JSON.stringify(people));
  }

  delete(index: number): void {
    const people = this.getAll();
    people.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(people));
  }
}
