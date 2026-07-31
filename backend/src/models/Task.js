/**
 * Modelo de Tarea
 * Define la estructura y validaciones de una tarea
 */

class Task {
  constructor(id, title, description = '', status = 'pending') {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status; // pending, in_progress, done
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  // Estados válidos para una tarea
  static VALID_STATUSES = ['pending', 'in_progress', 'done'];

  /**
   * Valida que los datos de la tarea sean correctos
   * @returns {Object} - { isValid: boolean, errors: string[] }
   */
  static validate(data) {
    const errors = [];

    // Validar title (obligatorio)
    if (!data.title || typeof data.title !== 'string') {
      errors.push('El título es obligatorio');
    } else if (data.title.length < 1 || data.title.length > 100) {
      errors.push('El título debe tener entre 1 y 100 caracteres');
    }

    // Validar description (opcional pero con máximo)
    if (data.description && data.description.length > 500) {
      errors.push('La descripción no puede exceder 500 caracteres');
    }

    // Validar status (debe estar en la lista de válidos)
    if (data.status && !this.VALID_STATUSES.includes(data.status)) {
      errors.push(`El estado debe ser: pending, in_progress o done`);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = Task;