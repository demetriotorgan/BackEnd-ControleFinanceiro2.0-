const mongoose = require('mongoose');

const RegistroSchema = new mongoose.Schema({
    data:{
        type:Date, 
        default: Date.now,
        required:true,
    },
    valor:{
        type:Number,
        required: true,
    },
    tipo:{
        type:String,
        enum:['Debito', 'Credito'],
        required: true,
    },
    natureza:{
        type:String,
        enum:['Essencial', 'Nao-Essencial'],
        required: true,
    },    
    local:{
        type:String,
        enum:['Supermercado', 'Bebidas', 'Lanche', 'Abastecimento', 'Agua', 'Luz', 'Internet', 'Farmacia','Outros'],        
        required:true,
    },    
});

module.exports = RegistroSchema;