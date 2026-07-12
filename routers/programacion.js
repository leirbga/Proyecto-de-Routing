const express = require('express');
const {programacion} = require('../cursos/cursos.js').inforCursos;
const routerProgramacion = express.Router();

routerProgramacion.get('/', (request, response) =>{
    response.send(JSON.stringify(programacion));
});

routerProgramacion.get('/:lenguaje', (request, response) =>{
    const lenguaje = request.params.lenguaje;
    const resultados = programacion.filter(curso => curso.lenguaje === lenguaje);

    if (resultados.length === 0){
        return response.status(404).send(`No se encontraron cursos de ${lenguaje}`);
    }

    if(request.query.ordenar === 'vistas'){
        response.send(JSON.stringify(resultados.sort((a, b) => b.vistas - a.vistas)));
    }

    response.send(JSON.stringify(resultados));
    
    
});

routerProgramacion.get('/:lenguaje/:nivel', (request, response) =>{
    const lenguaje = request.params.lenguaje;
    const nivel = request.params.nivel;

    const resultados = programacion.filter(curso => curso.lenguaje === lenguaje && curso.nivel === nivel);

    if (resultados.length === 0){
        return response.status(404).send(`No se encontraron cursos de ${lenguaje} de nivel ${nivel}`);
    }

    response.send(JSON.stringify(resultados));
});


module.exports.routerProgramacion = routerProgramacion;