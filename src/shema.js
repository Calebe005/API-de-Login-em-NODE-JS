import mongoose from "mongoose";

const schema = new mongoose.Schema({
    id: {type: Number, required: true},
    nome: {type: String, required: true},
    idade: {type: Number, required: true},
    email: {type: String, required: true},
    senha: {type: String, required: true}
});

export const UserModel = new mongoose.model("usuarios", schema);