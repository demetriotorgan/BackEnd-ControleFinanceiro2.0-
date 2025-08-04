const CategoriaSchema = require('../model/CategoriaSchema');

//Cria uma nova categoria de gastos com registros vazios
module.exports.criarCategoria = async(req, res)=>{
    try {
        const {nome} = req.body;
        if(!nome){
            return res.status(400).json({erro: 'O campo nome é obrigatório'});
        }

        //verifica se a categoria ja existe
        const existe = await CategoriaSchema.findOne({nome});
        if(existe){
            return res.status(400).json({erro: 'Categoria já existe'});
        }

        //Cria e salva com registros vazios
        const novaCategoria = new CategoriaSchema({
            nome,
            registros:[],
        });
        const categoriaSalva = await novaCategoria.save();
        res.status(201).json(categoriaSalva);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};


//Listar categorias salvas
module.exports.listarCategorias = async(req,res)=>{
    try {
        const categorias = await CategoriaSchema.find();
        res.status(200).json(categorias);
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};

//Excluir categoria
module.exports.excluirCategoria = async(req,res)=>{
    try {
        const {id} = req.params;
        const categoria = await CategoriaSchema.findByIdAndDelete(id);
        if(!categoria){
            return res.status(400).json({erro:'Categoria não encontrada'});
        }
        res.status(200).json({mensagem:'Categoria excluida com sucesso'});
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};

module.exports.editarCategoria = async(req,res)=>{
    try {
        const {id} = req.params;
        const {nome} = req.body;

        if(!nome){
            return res.status(400).json({erro:'O novo nome é obrigatório'});
        }
        const categoriaAtualizada = await CategoriaSchema.findByIdAndUpdate(
            id,
            {nome},
            {new: true, runValidators: true}
        );
        if (!categoriaAtualizada){
            return res.status(400).json({erro:'Categoria não encontrada'});
        }
        res.status(200).json(categoriaAtualizada);
    } catch (error) {
        res.status(500).json({erro: error.message});
    }
};