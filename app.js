const express = require('express');
const app = express();
const {inforCursos} = require('./cursos/cursos.js');


//routers

const routerProgramacion = require('./routers/programacion.js');
app.use('/cursos/programacion', routerProgramacion);

const routerMatematica = require('./routers/matematicas.js');
app.use('/cursos/matematicas', routerMatematica);


//routing

app.get('/', (request, response) => {
    response.send('Mi primer servidor con Express. Cursos');
});

app.get('/cursos', (request, response) =>{
    response.send(JSON.stringify(inforCursos));
});

const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () =>{
    console.log(`El Servidor esta escuchando en el puerto ${PUERTO}...`);
});