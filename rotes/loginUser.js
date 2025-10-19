import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../src/shema.js";

const router = express.Router();

router.post("/", async (req, res)=>{
    const {email, senha} = req.body;
    
    // Verifica se o email esta cadastrado:
    const dado = await UserModel.find({email: email});
    if(dado.length <= 0){
        return res.status(404).send("Usuário não encontrado!")
    }
    // Verifica se a senha está correta
    try{
        const senhaCorreta = await bcrypt.compare(senha, dado[0].senha);
        if(!senhaCorreta){return res.status(400).send("Senha incorreta!")}
    }catch(err){
        console.error(err.message);
        res.send("Erro ao verificar senhas")
    }

    //Caso o usuario tenha login cria token de acesso:
    const secret = process.env.SECRET;
    const token = jwt.sign({nome: dado[0].email, acess: "user"}, secret, {expiresIn:"1h"})
    res.status(200).send(token);
});

export default router