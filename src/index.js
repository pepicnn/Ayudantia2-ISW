const express = require ("express");
const animalesRoutes = require("./routes/animalesRoutes");

const app = express();
const PORT = 3000;

//middlewarre para procesar json en el cuerpo de la peticion
app.use(express.json());

//Usar rutas definidas
app.use("/api", animalesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
