const Cliente = require('../models/clienteModel');

exports.crearCliente = (req, res) => {
    const { nombre, telefono, email } = req.body;

    if (!nombre || !telefono || !email) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    Cliente.crear({ nombre, telefono, email }, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                mensaje: 'Error al crear el cliente'
            });
        }

        res.status(201).json({
            mensaje: 'Cliente creado correctamente',
            id: result.insertId
        });
    });
};


exports.obtenerClientes = (req, res) => {
    Cliente.obtenerTodos((err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                mensaje: 'Error al obtener los clientes'
            });
        }

        res.status(200).json(results);
    });
};