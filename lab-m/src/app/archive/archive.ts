import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [DatePipe, MatButtonModule, MatCardModule],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  tasks: Task[] = [];

  constructor(
    private tasksService: Tasks,
  ) {
  }

  ngOnInit(): void {
    this.tasksService.index(true).subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  delete(task: Task): void {
    this.tasksService.delete(task).subscribe(() => {
      this.ngOnInit();
    });
  }
}
