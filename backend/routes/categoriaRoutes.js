const express = require('express');
const router = express.Router();
const {criarCategoria, listarCategorias, excluirCategoria, editarCategoria} = require('../contollers/categoriaController');
const {adicionaRegistro, removerRegistro, editarRegistro} = require('../contollers/registroController');

//--------Categoria
//Rota para criar uma nova categoria
router.post('/save', criarCategoria);

//Listar categorias salvas
router.get('/', listarCategorias);

//Excluir uma categoria
router.delete('/:id', excluirCategoria);

//Editar Nome da Categoria
router.put('/editar/:id', editarCategoria);

//------------Registro
//Adiciona um novo registro a uma categoria Existente
router.put('/:id/registro', adicionaRegistro);

//Excluir registro
router.delete('/:categoriaId/registro/:registroId', removerRegistro);

//Editar Registro
router.put('/:categoriaId/registro/:registroId', editarRegistro);

module.exports = router;