import express from 'express';

const app = express();

const port = 3000;

app.use(express.json());

app.use(express.static("./public"));

app.get('/contacto/:id' , (req, res) => {
    console.log(req.params.id);
    res.send('Hola mundo desde el get de mi servidor en la ruta /contacto');    
});

app.post('/algo' , (req, res) => {
    console.log(req.body);
    res.send("Hola mundo desde el post de mi servidor en la ruta /algo");    
});

app.put('/algo' , (req, res) => {
    res.send("Hola mundo desde el put de mi servidor en la ruta /algo");    
});

app.delete('/algo' , (req, res) => {
    res.send("Hola mundo desde el delete de mi servidor en la ruta /algo");    
});

app.use((req, res) => {
    res.status(404).send("No existe la ruta que estás buscando");
});



app.listen(port, () => {
    console.log(`El servidor está escuchando en la ruta http://localhost:${port}`);
});