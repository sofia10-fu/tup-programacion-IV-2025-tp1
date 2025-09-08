import express from "express"

const app = express()

app.use(express.json())
let tareas = []

// Primer endpoint
app.get("/", (req, res) => {
    res.status(200).send("Hola mundo")
})

app.post("/tareas", (req, res) => {
    const { nombre, completada } = req.body;

    if (tareas.find((a) => a.nombre === nombre)) {
        res.status(400).send("Ya existe esta tarea con ese nombre");
        return;
    }

    tareas.push({ nombre, completada });

    res.json({mensaje: "Tarea agregada con exito"})
});

app.get("/tareas", (req, res) => {
    res.send(tareas)
})

app.get("/tareas/completas", (req, res) => {
    const completada = tareas.filter((t) => t.completada);
    return res.json(completada);
});

app.get("/tareas/incompletas", (req, res) => {
    const nocompletada = tareas.filter((t) => !t.completada);
    return res.json(nocompletada);
});

app.put("/tareas/actualizar/:nombre", (req, res) => {
    const { nombre } = req.params
    const { completada } = req.body

    const tarea = tareas.find(t => t.nombre.toLowerCase() === nombre.toLowerCase())

    if (!tarea) {
        res.status(404).send("Tarea no encontrada")
    }

    tarea.completada = completada
    res.json(tarea)
})

const port = 3000 
app.listen(port,() => {
    console.log("Servidor levantado")
})
