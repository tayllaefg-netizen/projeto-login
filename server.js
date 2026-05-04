const express = require('express');
const path = require('path');

const validar = require('./middlewares/validar');

const app = express();

app.use(express.json());

//SERVIR ARQUIRVOS ESTÁTICOS 
app.use(express.static(path.join(__dirname, 'public')));

//ROTA COM MIDDLEWARE
app.post('/cadastro', validar, (req, res) => {
    res.json({})
});

app.listen(3000, () => {
    console.log("Rodando na porta 3000")
});