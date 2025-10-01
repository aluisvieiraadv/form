const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Conexão com MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Pa29142721*', // sua senha aqui
  database: 'teste',

});

db.connect((err) => {
  if (err) throw err;
  console.log('Conectado ao banco teste!');
});

// Rota para receber o formulário
app.post('/enviar', (req, res) => {
  const { nome, email } = req.body;
  const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)';
  db.query(sql, [nome, email], (err, result) => {
    if (err) throw err;
    res.send('Dados enviados com sucesso!');
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});