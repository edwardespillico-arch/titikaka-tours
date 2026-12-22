import { useEffect, useState } from "react";
import FormularioReserva from "./components/FormularioReserva";
import ListaReservas from "./components/ListaReservas";
import Resumen from "./components/Resumen";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function App() {
  const [tours, setTours] = useState([]);
  const [reservas, setReservas] = useState([]);

  const cargarDatos = async () => {
    const [resTours, resReservas] = await Promise.all([
      fetch(`${API_URL}/api/tours`),
      fetch(`${API_URL}/api/reservas`),
    ]);
    setTours(await resTours.json());
    setReservas(await resReservas.json());
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const registrarReserva = async (datos) => {
    const res = await fetch(`${API_URL}/api/reservas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    if (!res.ok) {
      const body = await res.json();
      return body.error || "No se pudo registrar la reserva";
    }

    await cargarDatos();
    return true;
  };

  const eliminarReserva = async (id) => {
    const res = await fetch(`${API_URL}/api/reservas/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setReservas((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Titicaca Tours
          </h1>
          <p className="text-sm text-slate-600">
            Sistema de reservas - Puerto Lacustre de Puno
          </p>
        </header>

        <Resumen reservas={reservas} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <FormularioReserva tours={tours} onRegistrar={registrarReserva} />
          <ListaReservas reservas={reservas} onEliminar={eliminarReserva} />
        </div>
      </div>
    </div>
  );
}
