export default function Resumen({ reservas }) {
  const totalReservas = reservas.length;
  const totalPersonas = reservas.reduce(
    (acc, r) => acc + Number(r.personas),
    0,
  );
  const totalRecaudado = reservas.reduce((acc, r) => acc + Number(r.total), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-xl shadow p-5 border border-slate-200">
        <p className="text-sm text-slate-500">Total de reservas</p>
        <p className="text-2xl font-bold text-slate-800">{totalReservas}</p>
      </div>
      <div className="bg-white rounded-xl shadow p-5 border border-slate-200">
        <p className="text-sm text-slate-500">Total de personas</p>
        <p className="text-2xl font-bold text-slate-800">{totalPersonas}</p>
      </div>
      <div className="bg-white rounded-xl shadow p-5 border border-slate-200">
        <p className="text-sm text-slate-500">Recaudación total</p>
        <p className="text-2xl font-bold text-emerald-700">
          S/ {totalRecaudado.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
