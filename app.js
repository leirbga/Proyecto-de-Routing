const express = require('express');
const app = express();

const {inforCursos} = require('./cursos.js');


//routers
app.use('/cursos/programacion', routerProgramacion);

app.use('/cursos/matematicas', routerMatematica);


//routing

app.get('/', (request, response) => {
    response.send('Mi primer servidor con Express. Cursos');
});

app.get('/cursos', (request, response) =>{
    response.send(JSON.stringify(inforCursos));
});

//programacion

//matematicas

const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () =>{
    console.log(`El Servidor esta escuchando en el puerto ${PUERTO}...`);
});