const express = require('express');
const routerMatematica = express.Router();

routerMatematica.get('/', (request, response) =>{
    response.send(JSON.stringify(inforCursos.matematicas));
});

routerMatematica.get('/:tema', (request, response) =>{
    const tema = request.params.tema;
    const resultados = inforCursos.matematicas.filter(curso => curso.tema === tema);

    if (resultados.length === 0){
        return response.status(404).send(`No se encontraron cursos de ${tema}`);
    }

    response.send(JSON.stringify(resultados));
});
