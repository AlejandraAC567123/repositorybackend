require('dotenv').config();
const http = require('http');

function requestController(req, res) {
    console.log('Bienvenidos al curso');
    
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    res.end(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi App Desplegada</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        .card {
            background: rgba(255,255,255,0.08);
            border: 1px solid rgba(255,255,255,0.15);
            border-radius: 20px;
            padding: 50px 60px;
            text-align: center;
            backdrop-filter: blur(10px);
        }
        h1 { font-size: 2.5rem; margin-bottom: 10px; }
        p { font-size: 1.1rem; opacity: 0.75; margin-top: 10px; }
        .badge {
            display: inline-block;
            background: #e94560;
            padding: 6px 18px;
            border-radius: 20px;
            font-size: 0.85rem;
            margin-top: 20px;
            letter-spacing: 1px;
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>🚀 Servidor desplegado</h1>
        <p>Aplicación Node.js corriendo en producción</p>
        <p>Puerto: ${process.env.PORT || 3000}</p>
        <span class="badge">✅ ONLINE</span>
    </div>
</body>
</html>
    `);
}

const server = http.createServer(requestController);

const PORT = process.env.PORT || 3000;

server.listen(PORT, function() {
    console.log("Aplicacion corriendo en: " + PORT);
});