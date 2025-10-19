import mongoose from "mongoose";

export const connect = async () =>{
    try{
        await mongoose.connect(`mongodb+srv://${process.env.USER_DB}:${process.env.PASS_DB}@myfirstbank.ptybqsb.mongodb.net/?retryWrites=true&w=majority&appName=MyFirstBank`);
        console.log("Conectado!");
    }catch(err){
        console.log("Erro ao se conectar com o banco", err)
    }
}