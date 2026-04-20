const { z } = require('zod');

/**
 * Validaciones con ZOD, se pueden hacer todas las necesarias. Capa de seguridad
 */
exports.releaseSchema = z.object({
    repo: z.string().min(3)
});