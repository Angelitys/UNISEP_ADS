import express from "express";

const app = express();

const pessoas = [];

pessoas.push({
    nome: "Angelone",
    telefone: "666333"
});

app.get("/",(request, response)=>{
    return response.send(pessoas);
});

app.post('/cadastro', (request, response)=>{
    const nome = request.body.nome;
    const telefone = request.body.telefone;

    return response.send({nome, telefone});
})

app.listen(8080, () => {
    console.log("O servidor está rodando na porta 8080");
});

// http://localhost:8080    