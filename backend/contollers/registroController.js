const CategoriaSchema = require('../model/CategoriaSchema');

//Adiciona um novo registro a uma categoria existente
module.exports.adicionaRegistro = async(req,res)=>{
    try {
        const categoriaId = req.params.id;
        const {valor,tipo, natureza, local} = req.body;

        //Verifica se a categoria existe
        const categoria = await CategoriaSchema.findById(categoriaId);
        if(!categoria){
            return res.status(404).json({erro:'Categoria não encontrada'});
        }

        //Adiciona um novo registro na Cateogoria
        categoria.registros.push({valor, tipo, natureza,local});
        const categoriaAtualizada = await categoria.save();
        res.status(200).json(categoriaAtualizada);
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};

module.exports.removerRegistro = async(req,res)=>{
    try {
        const {categoriaId, registroId} = req.params;        
        const categoria = await CategoriaSchema.findById(categoriaId);
        if(!categoria){
            return res.status(400).json({erro: 'Categoria não encontrada'});
        }

        //Verifica se o registro existe
        const registro = categoria.registros.id(registroId);
        if(!registro){
            return res.status(400).json({erro: 'Registro não encontrado'});
        }

        //Remover Registro
        categoria.registros.pull(registroId);
        const categoriaAtualizada = await categoria.save();
        res.status(200).json(categoriaAtualizada);
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};

//Editar um registro
module.exports.editarRegistro = async(req,res)=>{
    try {
        const {categoriaId, registroId} = req.params;
        const dadosAtualizados = req.body;

        const categoria = await CategoriaSchema.findById(categoriaId);
        if(!categoria){
            return res.status(400).json({erro:'Categoria não encontrada'});
        }
        const registro = categoria.registros.id(registroId);
        if(!registro){
            return res.status(400).json({erro:'Registro não encontrado'});
        }

        //Atualiza os campos fornecidos
        Object.keys(dadosAtualizados).forEach((campo)=>{
            registro[campo] = dadosAtualizados[campo];
        });

        await categoria.save();
        res.status(200).json({mensagem:'Registro atualizado com sucesso', registro});
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};