/**
 * Persistencia de datos
 */

const releases = new Map();

module.exports = {
  save: (release) => {
    releases.set(release.id, release);
  },

  getById: (id) => {
    return releases.get(id);
  },

  getAll: () => {
    return Array.from(releases.values());
  }
};