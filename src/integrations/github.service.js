// exports.getPRData = async (repo, prNumber) => {
//   console.log(`Fetching PR ${prNumber} from ${repo}`);

//   // Simulación
//   return {
//     coverage: 75,
//     linkedJira: false,
//     frameworkDeprecated: false
//   };
// };

const fetch = global.fetch;

const BASE_URL = process.env.BASE_URL;

/**
 * Función que realiza llamado a api de github para extraer la información del PR
 * primero se llama al api general y con el sha se llama a check-runs para coverage
 * @param {*} owner 
 * @param {*} repo 
 * @param {*} prNumber 
 * @returns 
 */
exports.getPRData = async (owner, repo, prNumber) => {
    const prRes = await fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls/${prNumber}`, {
        headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github+json'
        }
    });

    if (!prRes.ok) {
        throw new Error('Failed to fetch PR');
    }

    const pr = await prRes.json();
    const sha = pr.head.sha;

    const checksRes = await fetch(
        `${BASE_URL}/repos/${owner}/${repo}/commits/${sha}/check-runs`,
        {
        headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            Accept: 'application/vnd.github+json'
        }
        }
    );

    if (!checksRes.ok) throw new Error('Failed to fetch checks');
    const checksData = await checksRes.json();

    // coverage
    const coverage = extractCoverage(checksData.check_runs) ?? 0;

    /**
     * Busco en titulo y body con regex si posiblemente existe JIRA.
     * normalmente las HUs se basan en letras mayusculas-numero
     */
    const hasJira = /[A-Z]+-\d+/.test(pr.title + pr.body);

    return {
        title: pr.title,
        linkedJira: hasJira,
        coverage: coverage ?? 0,
        frameworkDeprecated: false
    };
};

/**
 * Extracción de coverage (si lo hay) por medio de regex
 * problemas con codecov y coveralls
 * @param {*} checks 
 * @returns 
 */
function extractCoverage(checks) {
  for (const check of checks) {
    const text = `${check.name} ${check.output?.title} ${check.output?.summary}`;

    const match = text.match(/(\d{1,3})%/);

    if (match) {
      return Number(match[1]);
    }
  }

  return null;
}