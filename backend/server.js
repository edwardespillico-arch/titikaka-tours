const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/tours", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nombre, precio FROM tours ORDER BY id",
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los tours" });
  }
});

app.get("/api/reservas", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.id, r.cliente, r.tour_id, t.nombre AS tour_nombre, t.precio, r.personas, r.total
       FROM reservas r
       JOIN tours t ON r.tour_id = t.id
       ORDER BY r.id DESC`,
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener las reservas" });
  }
});

app.post("/api/reservas", async (req, res) => {
  const { cliente, tour_id, personas } = req.body;

  if (!cliente || typeof cliente !== "string" || cliente.trim() === "") {
    return res
      .status(400)
      .json({ error: "El nombre del cliente es obligatorio" });
  }

  const personasNum = Number(personas);
  if (!Number.isInteger(personasNum) || personasNum < 1 || personasNum > 20) {
    return res
      .status(400)
      .json({
        error: "La cantidad de personas debe ser un entero entre 1 y 20",
      });
  }

  const tourIdNum = Number(tour_id);
  if (!Number.isInteger(tourIdNum) || tourIdNum < 1) {
    return res.status(400).json({ error: "El tour seleccionado no es válido" });
  }

  try {
    const [tours] = await pool.query(
      "SELECT id, precio FROM tours WHERE id = ?",
      [tourIdNum],
    );
    if (tours.length === 0) {
      return res.status(400).json({ error: "El tour no existe" });
    }

    const precio = Number(tours[0].precio);
    const subtotal = precio * personasNum;
    const descuento = personasNum >= 5 ? subtotal * 0.1 : 0;
    const total = Number((subtotal - descuento).toFixed(2));

    const [result] = await pool.query(
      "INSERT INTO reservas (cliente, tour_id, personas, total) VALUES (?, ?, ?, ?)",
      [cliente.trim(), tourIdNum, personasNum, total],
    );

    res.status(201).json({
      id: result.insertId,
      cliente: cliente.trim(),
      tour_id: tourIdNum,
      personas: personasNum,
      total,
    });
  } catch (error) {
    res.status(500).json({ error: "Error al registrar la reserva" });
  }
});

app.delete("/api/reservas/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "ID inválido" });
  }

  try {
    const [result] = await pool.query("DELETE FROM reservas WHERE id = ?", [
      id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }
    res.json({ mensaje: "Reserva eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la reserva" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
