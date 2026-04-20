const { evaluateRules } = require('./rules');

describe('Rules Engine', () => {

    test('should return no issues when all conditions are met', () => {
        const result = evaluateRules({
            coverage: 90,
            linkedJira: true,
            frameworkDeprecated: false
            });

        expect(result).toEqual([]);
    });

    test('should detect low coverage', () => {
        const result = evaluateRules({
            coverage: 50,
            linkedJira: true,
            frameworkDeprecated: false
        });

        expect(result).toContain('LOW_COVERAGE');
    });

    test('should detect missing JIRA', () => {
        const result = evaluateRules({
            coverage: 90,
            linkedJira: false,
            frameworkDeprecated: false
        });

        expect(result).toContain('MISSING_JIRA');
    });

    test('should detect deprecated framework', () => {
        const result = evaluateRules({
            coverage: 90,
            linkedJira: true,
            frameworkDeprecated: true
        });

        expect(result).toContain('DEPRECATED_FRAMEWORK');
    });

});