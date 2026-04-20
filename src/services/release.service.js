const githubService = require('../integrations/github.service');
const nodemailerService = require('../services/nodemailer.service');
const { evaluateRules } = require('../rules/rules');
const { createReleaseModel } = require('../models/release.model');
const store = require('../models/store');

/**
 * Servicio que persiste toda la información procesada y persiste
 * @param {*} param0 
 * @returns 
 */
exports.processRelease = async ({ repo, prNumber, owner, tipoCambio, descripcion }) => {

    // crea modelo base
    const release = createReleaseModel({
        repo,
        prNumber,
        status: 'MANUAL_REQUIRED',
        issues: [],
        owner,
        tipoCambio,
        descripcion
    });

    let enviarMail = false;

    // Evalua si tipo es rs, requerimiento del ejercicio
    if(tipoCambio === 'rs'){
         // Obtener datos del servicio
        const prData = await githubService.getPRData(owner, repo, prNumber);
    
        // Evaluar reglas
        const issues = evaluateRules(prData);
    
        /**
         * Decidir estado y ejecutar correo en caso de fallo
         * requrimiento del ejercicio
         */
        let status = 'AUTO_APPROVED';
        
        if(issues.length !== 0){
            status = 'MANUAL_REQUIRED'
            enviarMail = true
        }

        release.issues = issues
        release.status = status
    }

    store.save(release);
    
    /**
     * Si hay issues enviar correo
     */
    //if(enviarMail){ const resMail = await nodemailerService.sendMail(release) }

    return release;
};