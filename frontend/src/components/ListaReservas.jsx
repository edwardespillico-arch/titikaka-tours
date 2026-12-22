export default function ListaReservas({ reservas, onEliminar }) {
  const confirmarEliminacion = (id, cliente) => {
    if (window.confirm(`¿Deseas eliminar la reserva de ${cliente}?`)) {
      onEliminar(id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Reservas registradas
      </h2>

      {reservas.length === 0 ? (
        <p className="text-sm text-slate-500">
          No hay reservas registradas aún.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Cliente</th>
                <th className="py-2 pr-3">Tour</th>
                <th className="py-2 pr-3 text-center">Personas</th>
                <th className="py-2 pr-3 text-right">Total</th>
                <th className="py-2 text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((r) => (
                <tr key={r.id} className="border-b border-slate-100">
                  <td className="py-3 pr-3 font-medium text-slate-800">
                    {r.cliente}
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{r.tour_nombre}</td>
                  <td className="py-3 pr-3 text-center text-slate-700">
                    {r.personas}
                  </td>
                  <td className="py-3 pr-3 text-right font-semibold text-slate-800">
                    S/ {Number(r.total).toFixed(2)}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => confirmarEliminacion(r.id, r.cliente)}
                      className="bg-red-600 text-white px-3 py-1 rounded-md text-xs font-medium transition-colors hover:bg-red-700"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
