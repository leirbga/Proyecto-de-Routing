const express = require('express');
const {matematicas} = require('../cursos/cursos.js').inforCursos;
const routerMatematica = express.Router();

//middleware
routerMatematica.use(express.json());

routerMatematica.get('/', (request, response) =>{
    response.send(JSON.stringify(matematicas));
});

routerMatematica.get('/:tema', (request, response) =>{
    const tema = request.params.tema;
    const resultados = matematicas.filter(curso => curso.tema === tema);

    if (resultados.length === 0){
        return response.status(404).send(`No se encontraron cursos de ${tema}`);
    }

    response.send(JSON.stringify(resultados));
});

routerMatematica.post('/', (request, response) =>{
    let cursoNuevo = request.body;
    matematicas.push(cursoNuevo);
    response.send(matematicas);
});

routerMatematica.put('/:id', (request, response) =>{
    const cursoActualizado = request.body;
    const id = request.params.id;
    const indice = matematicas.findIndex(curso => curso.id == id);

    if(indice >= 0){
        matematicas[indice] = cursoActualizado;
    }

    response.send(JSON.stringify(matematicas));
});


routerMatematica.patch('/:id', (request, response) =>{
  const informacionActualizada = request.body;
  const id = request.params.id;
  const indice = matematicas.findIndex(curso => curso.id == id);

   if(indice >= 0){
        const cursoModificado  = matematicas[indice];
        Object.assign(cursoModificado, informacionActualizada);
    }

    response.send(JSON.stringify(matematicas));
});


routerMatematica.delete('/:id', (request, response) =>{
   const id = request.params.id;
   const indice = matematicas.findIndex(curso => curso.id == id);

   if(indice >= 0){
       matematicas.splice(indice, 1);
    }

    response.send(JSON.stringify(matematicas));
});

module.exports = routerMatematica;