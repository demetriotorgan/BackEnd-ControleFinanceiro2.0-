const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const routes = require('./routes/categoriaRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

mongoose
    .connect(process.env.DATABASE_URL)
    .then(()=>console.log('Conectado ao MongoDB'))
    .catch((err)=>console.log(err));

app.use('/api/categorias', routes);
app.listen(PORT, ()=>console.log(`Rodando na porta ${PORT}`));