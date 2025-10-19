import express from "express";
import jwt from "jsonwebtoken";
import path from "path";
import { UserModel } from "../src/shema.js";
import {fileURLToPath} from "url"

const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

const router = express.Router();

async function autentication(req, res, next){
    const auth = req.headers["authorization"]
    try{
        const permitido = jwt.verify(auth, process.env.SECRET);
        req.usuarioPerimitdo = permitido
        next();
    }catch(err){
        return res.status(401).send("Não autorizado!");
    }
    
}
// router.use(express.static(path.join( _dirname,"../src/files/")));
router.get("/", autentication,(req, res)=>{
    const usuario = req.usuarioPerimitdo;
    // Pagina de usuário
     res.status(200).sendFile(path.join(_dirname,"index.html"));

});

export default router;