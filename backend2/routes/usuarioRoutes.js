const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../model/User');

//--------------Rotas de Registro de usuario
router.post('/register', async(req,res)=>{
    const {email, password} = req.body;

    try {
        const userExists = await User.findOne({email});
        if(userExists) return res.status(400).json({msg:'Usuário já cadastrado'});

        const user = new User({email, password});
        await user.save();
        res.status(201).json({msg:'Usuario cadastrado com sucesso'});
    } catch (error) {
        res.status(500).json({msg:'Erro ao cadastrar usuário'});
    }
});

//--------------Rota de Login
router.post('/login', async(req,res)=>{
    const {email, password} = req.body;

    try {
        const user = await User.findOne({email});   
        if(!user) return res.status(400).json({msg:'Usuário não encontrado'});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({msg:'Senha inválida'});

        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET,{
            expiresIn: '1h'
        });
        res.json({token});
    } catch (error) {
        res.status(500).json({msg:'Erro no servidor'})
    }
});

module.exports = router;