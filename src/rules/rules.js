/**
 * Reglas de validación, se pueden agregar o quitar las que se quieran
 * @param {*} data 
 * @returns 
 */

exports.evaluateRules = (data) => {
    const issues = [];

    if (data.coverage < 80) {
        issues.push('LOW_COVERAGE');
    }

    if (!data.linkedJira) {
        issues.push('MISSING_JIRA');
    }

    if (data.frameworkDeprecated) {
        issues.push('DEPRECATED_FRAMEWORK');
    }

    return issues;
};