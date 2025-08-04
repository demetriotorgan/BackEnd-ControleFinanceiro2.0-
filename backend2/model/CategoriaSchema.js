const mongoose = require('mongoose');
const RegistroSchema = require('./RegistroSchema');

const CategoriaSchema = new mongoose.Schema({
    nome:{
        type:String,
        required: true,
        unique:true,
    },
    registros:[RegistroSchema]
});

module.exports = mongoose.model('Categoria', CategoriaSchema);