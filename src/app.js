require('dotenv').config();

const express = require('express');
const cors = require('cors');

/**
 * Se introduce helmet como capa básica de seguridad
 */
const helmet = require('helmet');


const releaseController = require('./controllers/release.controller');
const mainUrl = process.env.MAIN_URL

const app = express();

app.use(express.json());
app.use(helmet())
app.use(cors());

/**
 * Endpoints: get / para verificar funcionamiento
 * post /releases para crear
 * get /releases para obtener creados y persistidos
 */
app.get(`${mainUrl}/`, (req, res) => { res.send('api funcionando') })
app.post(`${mainUrl}/releases`, releaseController.createRelease);
app.get(`${mainUrl}/releases`, releaseController.getAllReleases);


/* No se encuentra en los requerimientos pero a futuro sirve para filtrar, editar, etc.. */
app.get(`${mainUrl}/releases/:id`, releaseController.getReleaseById);

app.use((err, req, res, next) => {
  console.error(err);
  /**
   * Normalmente no se retorna el error porque puede dar lugar a explotar vulnerabilidades
   * pero para un prototipo nos sirve para tener más información del error
   */
  res.status(500).json({ message: 'Internal Server Error', error: err });
});

module.exports = app;