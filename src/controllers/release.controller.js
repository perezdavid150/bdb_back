const { releaseSchema } = require('../utils/validation');
const releaseService = require('../services/release.service');
const store = require('../models/store');

/**
 * función principal de controler que crea un release
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns 
 */
exports.createRelease = async (req, res, next) => {
    try {
        
        /**
         * Validaciones pequeñas con ZOD
         */
        const parsed = releaseSchema.safeParse(req.body);
        
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid input',
                errors: parsed.error.errors
            });
        }

        const { repo, prNumber, owner, tipoCambio, descripcion } = req.body;

        /**
         * Validaciones antiguas, se pueden hacer con ZOD
         */
        if (!repo || !prNumber || !owner) {
            return res.status(400).json({
                message: 'repo, prNumber, owner son requeridos'
            });
        }

        /**
         * llamado a servicio para hacer todas las peticiones
         */
        const result = await releaseService.processRelease({ repo, prNumber, owner, tipoCambio, descripcion });

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

/**
 * Retorna los releases persistidos
 * @param {*} req 
 * @param {*} res 
 */
exports.getAllReleases = (req, res) => {
    const releases = store.getAll();
    res.json(releases);
};

/**
 * No solicitado pero retorna un release particular por el id
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
exports.getReleaseById = (req, res) => {
    const release = store.getById(req.params.id);

    if (!release) {
        return res.status(404).json({ message: 'Not found' });
    }

    res.json(release);
};