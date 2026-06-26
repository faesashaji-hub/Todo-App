import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task';
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css']
})
export class Tasks implements OnInit {

  task = {
    user_id: 1,
    title: '',
    description: '',
    due_date: '',
    priority: 'Low'
  };

  tasks: any[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  addTask() {
    this.taskService.addTask(this.task).subscribe(() => {

      alert('Task Added Successfully');

      this.loadTasks();

      this.task = {
        user_id: 1,
        title: '',
        description: '',
        due_date: '',
        priority: 'Low'
      };
    });
  }

  loadTasks() {
    this.taskService.getTasks().subscribe((data: any) => {
      this.tasks = data;
    });
  }

  deleteTask(id: number) {
    if (confirm('Delete this task?')) {
      this.taskService.deleteTask(id).subscribe(() => {
        this.loadTasks();
      });
    }
  }
}