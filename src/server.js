require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT;

/**
 * Inicio de server
 */
app.listen(PORT, () => {
  console.log(`Server ejecutando en puerto: ${PORT}`);
});