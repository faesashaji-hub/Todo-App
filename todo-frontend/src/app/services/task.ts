import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  apiUrl = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) {}

  addTask(data: any) {
    return this.http.post(`${this.apiUrl}/add`, data);
  }

  getTasks() {
    return this.http.get(`${this.apiUrl}`);
  }

  updateTask(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/update/${id}`, data);
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }

  getDashboardStats() {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }
}