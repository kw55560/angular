import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule,
    DatePipe,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {};

  constructor(
    private tasksService: TasksService,
  ) {
  }

  ngOnInit(): void {
    this.tasksService.index().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  canAddTask(): boolean {
    return !!this.newTask.title?.trim();
  }

  addTask(): void {
    if (!this.canAddTask()) {
      return;
    }
    const task: Task = {
      title: this.newTask.title,
      deadline: this.newTask.deadline,
      completed: false,
      archived: false,
    };
    this.tasksService.post(task).subscribe(() => {
      this.newTask = {};
      this.ngOnInit();
    });
  }

  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe();
  }

  canArchiveCompleted(): boolean {
    return this.tasks.some(task => task.completed);
  }

  archiveCompleted(): void {
    const requests = this.tasks
      .filter(task => task.completed)
      .map(task => {
        task.archived = true;
        return this.tasksService.put(task);
      });
    forkJoin(requests).subscribe(() => {
      this.ngOnInit();
    });
  }
}
