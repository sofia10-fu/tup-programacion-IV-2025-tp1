import express, { json } from "express"

const app = express()

app.use(express.json())
let Alumno = [];

// Primer endpoint
app.get("/", (req, res) => {
    res.status(200).send("Hola mundo")
})

app.post("/Alumno", (req, res) => {
    const { nombre, notas } = req.body;


    if (Alumno.find((a) => a.nombre === nombre)) {
        res.status(400).send("Ya existe un alumno con ese nombre");
        return;
}

Alumno.push({nombre, notas });
res.send("alumno guardado");
});

app.get("/Condicion", (req, res) => {
    const notas = Alumnos.map((a) => {
    const promedio =
    a.notas.reduce((acum, notas) => acum + notas, 0) / a.notas.length;
    
   let Condicion = "";
   if (promedio < 6) {
    Condicion = "desaprobado";
        } else if (promedio >= 6 && promedio <= 7) {
     Condicion = "regular";
        } else if (promedio >=8) {
    Condicion = "promocionado"
        }
   return { ...a, promedio, Condicion };
    });
   res.json(notas);
});

const port = 3000 
app.listen(port,() => {
    console.log("Servidor levantado")
})