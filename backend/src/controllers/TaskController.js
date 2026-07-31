/**
 * Controlador de Tareas
 * Maneja las peticiones HTTP y delega la lógica al servicio
 */

const taskService = require('../services/TaskService');

class TaskController {
  /**
   * GET /api/tasks - Obtener todas las tareas
   */
  getAllTasks(req, res) {
    try {
      const tasks = taskService.getAllTasks();
      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Error al obtener tareas',
        details: error.message
      });
    }
  }

  /**
   * GET /api/tasks/:id - Obtener una tarea por ID
   */
  getTaskById(req, res) {
    try {
      const { id } = req.params;
      const task = taskService.getTaskById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Tarea no encontrada'
        });
      }

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Error al obtener la tarea',
        details: error.message
      });
    }
  }
  /**
   * POST /api/tasks - Crear una nueva tarea
   */
  createTask(req, res) {
    try {
      const data = req.body;
      const result = taskService.createTask(data);

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Error al crear la tarea',
        details: error.message
      });
    }
  }

  /**
   * PUT /api/tasks/:id - Actualizar una tarea
   */
  updateTask(req, res) {
    try {
      const { id } = req.params;
      const data = req.body;
      const result = taskService.updateTask(id, data);

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Error al actualizar la tarea',
        details: error.message
      });
    }
  }

  /**
   * DELETE /api/tasks/:id - Eliminar una tarea
   */
  deleteTask(req, res) {
    try {
      const { id } = req.params;
      const result = taskService.deleteTask(id);

      if (!result.success) {
        return res.status(404).json(result);
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Error al eliminar la tarea',
        details: error.message
      });
    }
  }
}

module.exports = new TaskController();