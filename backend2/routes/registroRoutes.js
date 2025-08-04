const express = require('express');
const router = express.Router();
const authMiddlleware = require('../middlleware/authMiddlleware');
const { adicionaRegistro, removerRegistro, editarRegistro } = require('../contollers/registroController');

//------------Registro
//Adiciona um novo registro a uma categoria Existente
router.put('/:id/registro', authMiddlleware, adicionaRegistro);

//Excluir registro
router.delete('/:categoriaId/registro/:registroId', authMiddlleware, removerRegistro);

//Editar Registro
router.put('/:categoriaId/registro/:registroId', authMiddlleware, editarRegistro);

module.exports = router;