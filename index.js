require('dotenv').config();
const http = require('http');

function requestController(req, res) {
    console.log('Bienvenidos al curso');
    
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    
    res.end('¡Hola! El servidor está respondiendo correctamente.');
}

const server = http.createServer(requestController);


const PORT = process.env.PORT || 3000;

server.listen(PORT, function() {
    console.log("Aplicacion corriendo en: " + PORT);
});