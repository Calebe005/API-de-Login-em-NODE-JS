/*
Sistema de login:

conexão com o MONGO.db
CRUD completo
Autenticação de token JWT
Mostrar dados diferentes de acordo com o usuário
 Gravação e autenticação de hash com bcrypt

Criar uma rota de accesso privado com JWT
*/ 
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import {connect}  from "./src/connect.js" 

// Rotes
import rt_cadastro from "./rotes/cadastroUser.js" // Rota de cadastro;
import rt_login from "./rotes/loginUser.js" // Rota de login;
import rt_perfil from "./rotes/perfilUser.js" // Rota de perfil;
import rt_options from "./rotes/optUser.js" // Rota de atualização de registro;

dotenv.config();
const app = express();

connect();
app.use(cors());
app.use(express.json());

app.use("/cadastro", rt_cadastro); // Rota de cadastro

app.use("/login", rt_login); // Rota de login


app.use("/perfil", rt_perfil); // Rota perfil.

app.use("/opt", rt_options); // Rota para atualização e remoção de usuário;


app.listen(8000,(err)=>{
    if(err){
        console.log("Erro ao inicializar servidor!");
        return
    }
    console.log("Servidor no ar!: 8000");
})