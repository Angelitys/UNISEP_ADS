const express = require("express");

const app = express(); // Quando tem ()  no final da constante é uma função;

app.get("/alunos", (request, response)=> {
    const filtro = request.query.filtro;
    console.log(filtro)

    const alunos = [
        { nome: "Angelo"},
        { nome: "Clovis"},
        { nome: "Pedro"},
        { nome: "Murilo"},
        { nome: "Bruno"}
    ];

   alunos.filter(i => i === "Angelo");


    response.send(alunos);
    });

    

app.listen(8080, ()=> {
    console.log("This is Server in 8080")

});

// GET = BUSCAR
// POST =  ENVIAR E RETORNA
// DELETE = DELETA
// POST = ATUALIZA