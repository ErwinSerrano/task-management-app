/**
 * Servicio de Tareas
 * Contiene la lógica de negocio para operaciones CRUD
 */

const { v4: uuidv4 } = require('uuid');
const Task = require('../models/Task');

class TaskService {
  constructor() {
    // Base de datos en memoria (lista de tareas)
    this.tasks = [];
  }

  /**
   * Obtener todas las tareas
   */
  getAllTasks() {
    return this.tasks;
  }

  /**
   * Obtener una tarea por ID
   */
  getTaskById(id) {
    const task = this.tasks.find(t => t.id === id);
    return task || null;
  }

  /**
   * Crear una nueva tarea
   */
  createTask(data) {
    // Validar datos
    const validation = Task.validate(data);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    // Crear tarea con ID único
    const id = uuidv4();
    const newTask = new Task(
      id,
      data.title,
      data.description || '',
      data.status || 'pending'
    );

    this.tasks.push(newTask);

    return {
      success: true,
      data: newTask
    };
  }

  /**
   * Actualizar una tarea
   */
  updateTask(id, data) {
    const task = this.getTaskById(id);
    if (!task) {
      return {
        success: false,
        error: 'Tarea no encontrada'
      };
    }

    // Validar solo los campos que se envían
    const validationData = {
      title: data.title !== undefined ? data.title : task.title,
      description: data.description !== undefined ? data.description : task.description,
      status: data.status !== undefined ? data.status : task.status
    };

    const validation = Task.validate(validationData);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    // Actualizar los campos
    if (data.title !== undefined) task.title = data.title;
    if (data.description !== undefined) task.description = data.description;
    if (data.status !== undefined) task.status = data.status;
    task.updatedAt = new Date();

    return {
      success: true,
      data: task
    };
  }

  /**
   * Eliminar una tarea
   */
  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return {
        success: false,
        error: 'Tarea no encontrada'
      };
    }

    this.tasks.splice(index, 1);

    return {
      success: true,
      message: 'Tarea eliminada correctamente'
    };
  }
}

// Exportar una instancia única (patrón Singleton)
module.exports = new TaskService();