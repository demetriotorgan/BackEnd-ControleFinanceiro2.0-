const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const categoriaRoutes = require('./routes/categoriaRoutes');
const registroRoutes = require('./routes/registroRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.DATABASE_URL)
    .then(()=>console.log('Conectado ao MongoDB'))
    .catch((err)=>console.log(err));

//Rotas
app.use('/api/categorias', categoriaRoutes);
app.use('/api/categorias', registroRoutes);
app.use('/api/usuario', usuarioRoutes);

app.listen(PORT, ()=>console.log(`Rodando na porta ${PORT}`));