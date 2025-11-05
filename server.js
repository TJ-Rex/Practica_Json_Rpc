const { JSONRPCServer } = require("json-rpc-2.0");
const http = require("http");
const { registrarMetodos } = require("./usuarios");

// Crear instancia del servidor RPC
const server = new JSONRPCServer();

// Registrar los métodos CRUD del módulo usuarios
registrarMetodos(server);

// ======================
// 🖥️ Servidor HTTP
// ======================
const httpServer = http.createServer((req, res) => {
    if (req.method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk.toString()));
        req.on("end", async () => {
            const jsonRPCRequest = JSON.parse(body);
            const jsonRPCResponse = await server.receive(jsonRPCRequest);
            if (jsonRPCResponse) {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(jsonRPCResponse));
            }
        });
    } else {
        res.writeHead(404);
        res.end();
    }
});

httpServer.listen(3000, () =>
    console.log("🚀 Servidor JSON-RPC CRUD corriendo en http://localhost:3000")
);
