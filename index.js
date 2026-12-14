const express = require("express");
const rutas = require("./routes");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use("/api/tareas", rutas);

// Respuesta para rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        ok: false,
        error: "Ruta no encontrada"
    });
});


// Manejo centralizado de errores JSON
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            ok: false,
            error: "El formato JSON enviado no es valido"
        });
    }

    const estado = err.status || err.statusCode;

    if (Number.isInteger(estado) && estado >= 400 && estado < 500) {
        return res.status(estado).json({
            ok: false,
            error: "Solicitud invalida"
        });
    }

    console.error(err.message);

    return res.status(500).json({
        ok: false,
        error: "Error interno del servidor"
    });
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Servidor disponible en puerto ${PORT}`);
});
