import express from "express";
import { UserModel } from "../src/shema.js";

const router = express.Router();


// Atualizar usuário
router.patch("/:id", async (req, res)=>{
    const edit = req.params.id
    try{
        const update = await UserModel.findOneAndUpdate({id:edit},req.body,{
        new: true,
        runValidators: true
        });
        res.status(200).send("Usuário atualizado!");
    }catch(err){
        console.log("Falha ao atualizar!", err.message);
        res.status(400).send("Falha ao atualizar!");
    }
});

// Deletar um usuário:
router.delete("/:id", async(req, res)=>{
    const dlt = req.params.id;
    try{
        const delUser = await UserModel.findOneAndDelete({id: dlt});
        res.status(200).send("Usuário deletado!");
    }catch(err){
        res.status(400).send("Erro ao deletar!");
    }
});


export default router;