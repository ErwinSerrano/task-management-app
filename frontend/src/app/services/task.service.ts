/**
 * Servicio de Tareas
 * Comunica con el backend
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'done';
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:3000/api/tasks';

  constructor(private http: HttpClient) {}

  /**
   * Obtener todas las tareas
   */
  getAllTasks(): Observable<Task[]> {
    return this.http.get<ApiResponse<Task[] | Task>>(this.apiUrl).pipe(
      map((res) => {
        if (Array.isArray(res.data)) return res.data;
        return res.data ? [res.data] : [];
      })
    );
  }

  /**
   * Obtener una tarea por ID
   */
  getTaskById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crear una nueva tarea
   */
  createTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<ApiResponse<Task>>(this.apiUrl, task).pipe(
      map((res) => res.data)
    );
  }

  /**
   * Actualizar una tarea
   */
  updateTask(id: string, task: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, task);
  }

  /**
   * Eliminar una tarea
   */
  deleteTask(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}