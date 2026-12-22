import { useState } from "react";

export default function FormularioReserva({ tours, onRegistrar }) {
  const [cliente, setCliente] = useState("");
  const [tourId, setTourId] = useState("");
  const [personas, setPersonas] = useState("1");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const ok = await onRegistrar({
      cliente,
      tour_id: Number(tourId),
      personas: Number(personas),
    });

    if (ok === true) {
      setCliente("");
      setTourId("");
      setPersonas("1");
    } else if (typeof ok === "string") {
      setError(ok);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 border border-slate-200 space-y-4"
    >
      <h2 className="text-lg font-semibold text-slate-800">Nueva reserva</h2>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Cliente
        </label>
        <input
          type="text"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          placeholder="Nombre completo"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Tour
        </label>
        <select
          value={tourId}
          onChange={(e) => setTourId(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          required
        >
          <option value="">Seleccione un tour</option>
          {tours.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre} - S/ {Number(t.precio).toFixed(2)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Personas (1 a 20)
        </label>
        <input
          type="number"
          min="1"
          max="20"
          value={personas}
          onChange={(e) => setPersonas(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          required
        />
        <p className="text-xs text-slate-500 mt-1">
          10% de descuento desde 5 personas.
        </p>
      </div>

      <button
        type="submit"
        className="w-full bg-sky-700 text-white font-semibold py-2.5 rounded-lg transition-colors hover:bg-sky-800"
      >
        Registrar reserva
      </button>
    </form>
  );
}
