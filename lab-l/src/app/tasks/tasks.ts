import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule, DatePipe],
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

  addTask(): void {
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
