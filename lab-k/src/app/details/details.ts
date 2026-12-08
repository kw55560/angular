import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private personLs = inject(PersonLs);
  id: number = 0;
  person?: Person;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.id = +params['id'];
      this.person = this.personLs.getPerson(this.id);
    });
  }
}
