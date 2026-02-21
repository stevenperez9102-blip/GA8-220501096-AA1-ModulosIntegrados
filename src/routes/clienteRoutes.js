const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteControllers');

router.post('/', clienteController.crearCliente);
router.get('/', clienteController.obtenerClientes);

module.exports = router;