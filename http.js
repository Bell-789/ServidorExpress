import http from 'node:http';

const port = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.statusCode = 200;
        res.end('<h1>Bienvenido a mi pagina de inicio</h1>');
    } else if (req.url === '/contacto') {
        res.statusCode = 200;
        res.end('<h1>Telefono: 6871929616</h1>');
    } else {
      res.statusCode = 404;
       res.end('<h1>El recurso solicitado no se encuentra disponible</h1>');
            }
        });
        
        server.listen(port, () => {
            console.log(`Servidor escuchando en la ruta http://localhost:${port}`);
        });