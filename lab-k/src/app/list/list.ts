import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  private personLs = inject(PersonLs);
  people: Person[] = [];

  ngOnInit(): void {
    this.people = this.personLs.getAll();
  }

  delete(index: number): void {
    this.personLs.deletePerson(index);
    this.people = this.personLs.getAll();
  }
}
