import express from "express";
import bcrypt from "bcrypt";

import { UserModel } from "../src/shema.js";

const router = express.Router()

// Validação de dados do usuário:
async function validarUsuario(req, res, next){
    // Dados do usuario;
    let dados = req.body; 
    let email = dados["email"]
    let senha = dados["senha"]
    let idade = dados["idade"]

    // Validação de idade:
    if(idade< 18){return res.status(400).send("Idade inválida!")}
    // Validação de senha:
    if(senha.length < 8 || senha.length > 15){
        return res.status(400).send("A senha deve ter entre 8 e 16 caracteres!")
    }
    // Validação de email:
    if(!email.includes(".com") || (!email.includes("@hotmail") && !email.includes("@gmail"))){
        return res.status(400).send("Email inválido");
    }
    // Verificando se o email ja existe:
    let emailExiste = await UserModel.find({email:email});
    emailExiste = emailExiste.length > 0;

    if(emailExiste){return res.status(400).send("E-mail já cadastrado!")}

    next(); // Se todas as condições forem satisfeitas
}

// Registrar usuario
router.post("/", validarUsuario ,async (req, res)=>{
    const dados = req.body

    // Passar identificador:
    const ulRegistro = await UserModel.findOne().sort({_id: -1});
    if(ulRegistro === null){dados["id"] = 1}else{dados["id"] = ulRegistro["id"] + 1}
    
    // Encryptar a senha
    let senha = dados["senha"]
    let salt = parseInt(process.env.SALT);
    bcrypt.hash(senha,salt, async (err, hash)=>{
        if(err){
            console.log("Erro ao criar hash: ", err.message);
        }
        dados["senha"] =  hash; // Senha salva

        try{
            const userCad = await UserModel.create(dados); // Registrando usuário
            res.status(201).json(userCad);
            console.log("Usuário registrado!");
        }catch(err){
            console.error("Erro ao criar usuário", err.message);
        }
    });
});

export default router;