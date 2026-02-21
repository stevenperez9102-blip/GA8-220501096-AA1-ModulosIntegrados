const db = require('../config/db');

const Cliente = {

  crear: (cliente, callback) => {
    const sql = 'INSERT INTO clientes (nombre, telefono, email) VALUES (?, ?, ?)';
    db.query(sql, [cliente.nombre, cliente.telefono, cliente.email], callback);
  },

  obtenerTodos: (callback) => {
    const sql = 'SELECT * FROM clientes';
    db.query(sql, callback);
  }

};

module.exports = Cliente;