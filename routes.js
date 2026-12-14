
const express = require("express");
const tareas = require("./data");

const router = express.Router();

// Generar identificadores unicos
let siguienteId = Math.max(0, ...tareas.map(t => t.id)) + 1;

// GET: listar todas las tareas
router.get("/", (req, res) => {
    res.status(200).json({
        ok: true,
        datos: tareas
    });
});

// GET: consultar una tarea por ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({
            ok: false,
            error: "Tarea no encontrada"
        });
    }

    res.status(200).json({
        ok: true,
        datos: tarea
    });
});

// POST: crear una nueva tarea
router.post("/", (req, res) => {
    const { titulo, descripcion, completada } = req.body || {};

    // Validar campos obligatorios y tipos de datos
    if (
        typeof titulo !== "string" ||
        titulo.trim() === "" ||
        typeof descripcion !== "string" ||
        descripcion.trim() === "" ||
        typeof completada !== "boolean"
    ) {
        return res.status(400).json({
            ok: false,
            error: "Campos obligatorios o tipos invalidos"
        });
    }

    // Crear una nueva tarea
    const nuevaTarea = {
        id: siguienteId++,
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        completada: completada
    };

    // Agregar la tarea al array
    tareas.push(nuevaTarea);

    // Devolver el registro creado
    res.status(201).json({
        ok: true,
        mensaje: "Tarea creada correctamente",
        datos: nuevaTarea
    });
});


// PUT: actualizar una tarea existente

router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const posicion = tareas.findIndex(t => t.id === id);

    if (posicion === -1) {
        return res.status(404).json({
            ok: false,
            error: "Tarea no encontrada"
        });
    }

    const { titulo, descripcion, completada } = req.body || {};

    // Validar los campos recibidos
    if (
        typeof titulo !== "string" ||
        titulo.trim() === "" ||
        typeof descripcion !== "string" ||
        descripcion.trim() === "" ||
        typeof completada !== "boolean"
    ) {
        return res.status(400).json({
            ok: false,
            error: "Campos obligatorios o tipos invalidos"
        });
    }

    // Actualizar conservando el identificador original
    tareas[posicion] = {
        id: id,
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        completada: completada
    };

    res.status(200).json({
        ok: true,
        mensaje: "Tarea actualizada correctamente",
        datos: tareas[posicion]
    });
});

// DELETE: eliminar una tarea existente
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const posicion = tareas.findIndex(t => t.id === id);

    if (posicion === -1) {
        return res.status(404).json({
            ok: false,
            error: "Tarea no encontrada"
        });
    }

    // Eliminar la tarea del array
    const tareaEliminada = tareas.splice(posicion, 1)[0];

    res.status(200).json({
        ok: true,
        mensaje: "Tarea eliminada correctamente",
        datos: tareaEliminada
    });
});
module.exports = router;

