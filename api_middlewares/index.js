import express from "express"
const app = express();

app.use(express.json());

app.post("/cadastro", [validaCampos], (request, response) => {
    const { modelo, cor, ano} = request.body;


    function validaCampos(request, response, next) {
    const { modelo, cor, ano} = request.body;
    

    if(modelo){
        return response.send({msg: "O modelo é obrigatório"})
    }

    if(cor){
        return response.send({msg: "A cor é obrigatória"})
    }

    if(ano){
        return response.send({msg: "O ano é obrigatório"})
    }

    return response.send({ modelo, cor, ano})
}

    return next();


});

 app.listen(8080, () => {
    console.log("O servidor está rodando na porta 8080")
 });



