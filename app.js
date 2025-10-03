//importa o modulo express
const express = require("express");

// criar uma instancia do express, que representa o aplicativo web
const app = express();

//Define o numero da porta onde o servidor vai escutar requisições

const PORT = 8081;

// inicia o servidor, que fica escutando na porta definida
// sempre a linha do código
app.listen(PORT,()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});
