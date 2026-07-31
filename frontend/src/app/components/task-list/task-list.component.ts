/**
 * Componente de Lista de Tareas
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service'; // ajusta ruta si cambia

type TaskStatus = 'pending' | 'in_progress' | 'done';

interface NewTaskDto {
  title: string;
  description: string;
  status: TaskStatus;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="task-container">
      <div class="input-section">
        <input
          [(ngModel)]="newTask.title"
          placeholder="Título de la tarea"
          class="task-input"
        />
        <textarea
          [(ngModel)]="newTask.description"
          placeholder="Descripción (opcional)"
          class="task-textarea"
        ></textarea>
        <button (click)="addTask()" class="btn btn-primary">
          ➕ Agregar Tarea
        </button>
      </div>

      <div class="tasks-section">
        <h2>Mis Tareas ({{ tasks.length }})</h2>
        
        <div *ngIf="tasks.length === 0" class="empty-state">
          <p>No hay tareas. ¡Crea una nueva! 📝</p>
        </div>

        <div *ngFor="let task of tasks" class="task-card">
          <div class="task-header">
            <h3>{{ task.title }}</h3>
            <span [ngClass]="'status status-' + task.status">
              {{ getStatusLabel(task.status) }}
            </span>
          </div>
          
          <p *ngIf="task.description" class="task-description">
            {{ task.description }}
          </p>

          <div class="task-actions">
            <button 
              (click)="toggleTask(task)" 
              class="btn btn-toggle"
              [ngClass]="getActionButtonClass(task.status)"
            >
              {{ getActionButtonText(task.status) }}
            </button>
            <button (click)="deleteTask(task.id)" class="btn btn-danger">
              🗑️ Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-container {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
    }

    .input-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .task-input, .task-textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: Arial, sans-serif;
    }

    .task-textarea {
      resize: vertical;
      min-height: 80px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: bold;
      transition: background 0.3s;
    }

    .btn-primary {
      background: #007bff;
      color: white;
      width: 100%;
    }

    .btn-primary:hover {
      background: #0056b3;
    }

    .btn-toggle {
      flex: 1;
      padding: 8px 12px;
      font-size: 13px;
    }

    .btn-done {
      background: #28a745;
      color: white;
    }

    .btn-done:hover {
      background: #218838;
    }

    .btn-pending {
      background: #ffc107;
      color: #333;
    }

    .btn-pending:hover {
      background: #e0a800;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
      padding: 8px 12px;
      font-size: 12px;
    }

    .btn-danger:hover {
      background: #c82333;
    }

    .tasks-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .task-card {
      background: #fafafa;
      padding: 15px;
      margin-bottom: 15px;
      border-left: 4px solid #007bff;
      border-radius: 4px;
    }

    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .task-header h3 {
      margin: 0;
      color: #333;
    }

    .status {
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
    }

    .status-pending {
      background: #fff3cd;
      color: #856404;
    }

    .status-done {
      background: #d1e7dd;
      color: #0f5132;
    }

    .status-in_progress {
      background: #cfe2ff;
      color: #084298;
    }

    .task-description {
      color: #666;
      margin: 10px 0;
      font-size: 14px;
    }

    .task-actions {
      display: flex;
      gap: 10px;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
      color: #999;
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  newTask: NewTaskDto = {
    title: '',
    description: '',
    status: 'pending'
  };

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getAllTasks().subscribe(
      (response: any) => {
        // Soporta ambos formatos: array directo o { success, data }
        this.tasks = Array.isArray(response) ? response : (response?.data ?? []);
      },
      (error) => {
        console.error('Error al cargar tareas:', error);
      }
    );
  }

  addTask() {
    if (!this.newTask.title.trim()) {
      alert('Por favor ingresa un título');
      return;
    }

    this.taskService.createTask(this.newTask).subscribe(
      (response: any) => {
        const created = response?.data ?? response;
        this.tasks = [...this.tasks, created];
        this.newTask = { title: '', description: '', status: 'pending' };
      },
      (error) => {
        console.error('Error al crear tarea:', error);
        alert('Error al crear la tarea');
      }
    );
  }

  private getNextStatus(status: TaskStatus): TaskStatus {
    if (status === 'pending') return 'in_progress';
    if (status === 'in_progress') return 'done';
    return 'pending';
  }

  getStatusLabel(status: string): string {
    if (status === 'done') return '✅ Completada';
    if (status === 'in_progress') return '🔄 En progreso';
    return '⏳ Pendiente';
  }

  getActionButtonText(status: string): string {
    if (status === 'pending') return '▶️ Iniciar';
    if (status === 'in_progress') return '✅ Completar';
    return '↩️ Reabrir';
  }

  getActionButtonClass(status: string): string {
    return status === 'done' ? 'btn-done' : 'btn-pending';
  }

  toggleTask(task: any) {
    const nextStatus = this.getNextStatus(task.status);

    this.taskService.updateTask(task.id, { status: nextStatus }).subscribe(
      (response: any) => {
        const updated = response?.data ?? response;
        task.status = updated?.status ?? nextStatus;
      },
      (error) => {
        console.error('Error al actualizar tarea:', error);
      }
    );
  }

  deleteTask(id: string) {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.taskService.deleteTask(id).subscribe(
        () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
        },
        (error) => {
          console.error('Error al eliminar tarea:', error);
        }
      );
    }
  }
}