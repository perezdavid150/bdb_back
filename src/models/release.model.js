exports.createReleaseModel = ({ repo, prNumber, status, issues, owner, tipoCambio, descripcion }) => {
  return {
    id: Date.now().toString(),
    owner,
    tipoCambio,
    descripcion,
    repo,
    prNumber,
    status,
    issues,
    createdAt: new Date().toISOString()
  };
};