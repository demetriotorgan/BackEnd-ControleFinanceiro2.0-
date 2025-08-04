const express = require('express');
const router = express.Router();
const {criarCategoria, listarCategorias, excluirCategoria, editarCategoria} = require('../contollers/categoriaController');
const authMiddlleware = require('../middlleware/authMiddlleware');

//--------Categoria
//Rota para criar uma nova categoria
router.post('/save',authMiddlleware, criarCategoria);

//Listar categorias salvas
router.get('/', authMiddlleware, listarCategorias);

//Excluir uma categoria
router.delete('/:id',authMiddlleware, excluirCategoria);

//Editar Nome da Categoria
router.put('/editar/:id', authMiddlleware, editarCategoria);

module.exports = router;