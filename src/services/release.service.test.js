jest.mock('../integrations/github.service');

const githubService = require('../integrations/github.service');
const releaseService = require('./release.service');

describe('Release Service', () => {

    test('should auto approve when no issues', async () => {
        githubService.getPRData.mockResolvedValue({
            coverage: 90,
            linkedJira: true,
            frameworkDeprecated: false
        });

        const result = await releaseService.processRelease({
            repo: 'test/repo',
            prNumber: 1,
            tipoCambio:"rs"
        });

        expect(result.status).toBe('AUTO_APPROVED');
        expect(result.issues).toEqual([]);
    });

    test('should require manual when issues exist', async () => {
        githubService.getPRData.mockResolvedValue({
            coverage: 50,
            linkedJira: false,
            frameworkDeprecated: false
        });

        const result = await releaseService.processRelease({
            repo: 'test/repo',
            prNumber: 1,
            tipoCambio:"rs"
        });

        expect(result.status).toBe('MANUAL_REQUIRED');
        expect(result.issues.length).toBeGreaterThan(0);
    });

    test('should require manual when tipoCambio no rs', async () => {
        githubService.getPRData.mockResolvedValue({
            coverage: 50,
            linkedJira: false,
            frameworkDeprecated: false
        });

        const result = await releaseService.processRelease({
            repo: 'test/repo',
            prNumber: 1,
            tipoCambio:"fr"
        });

        expect(result.status).toBe('MANUAL_REQUIRED');
        expect(result.issues).toEqual([]);
    });

});