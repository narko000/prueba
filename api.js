const express = require ("express");
const fs = require  ("fs");
const pc = require ("picocolors");
const port = 5052;
const app = express();
const incidencias = require ("./DATOS_API/incidencias.json");
const clientes = require ("./DATOS_API/clientes.json");
app.use (express.json());

app.get

app.get

app.post



app.use((req, res, next) => {
    res.on("finish", () => {
        const status = res.statusCode;
        const color = status < 400 ? pc.green(status) : pc.red(status);
        console.log([${pc.cyan(req.method)}] ${req.url} -> ${color});
    });
    next();
});

app.put ("/api/clientes/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = clientes.findIndex (c => c.id === id);
    if (index === -1) {
        return res.status(404).json({error: "Not found"});
    }
    clientes[index] = {
        id: id,
        nombre: req.body.nombre || clientes[index].nombre,
        email: req.body.email || clientes[index].email,
        telefono: req.body.telefono || clientes[index].telefono
    };
    fs.writeFileSync("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2));
    res.json(clientes[index]);
});

app.delete ("/api/clientes/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = clientes.findIndex(c => c.id === id);
    if (index === -1) {
        return res.status(404).json({error: "Not found"});
    }
    clientes.splice(index, 1);
    fs.writeFileSync("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2));
    res.json({mensaje: "cliente eliminado"});
});

app.use((req, res) => {
    res.status(404).send("Error 404 Page Not Found");
});

app.listen(port, () => {
    console.log(pc.green("Servidor escuchando en http://localhost:${port}"));
});

