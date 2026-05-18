export default function OrganizadorDiario() {
  const horas = [
    "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
    "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
    "18:00", "19:00", "20:00", "21:00", "22:00"
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Organizador Diário de Tarefas
        </h1>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-lg font-semibold mb-2">Data</label>
            <input type="date" className="w-full border rounded-xl p-3" />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">
              Objetivo Principal do Dia
            </label>
            <input
              type="text"
              placeholder="Escreve o teu objetivo principal"
              className="w-full border rounded-xl p-3"
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Prioridades do Dia</h2>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <input
                key={item}
                type="text"
                placeholder={`Prioridade ${item}`}
                className="w-full border rounded-xl p-3"
              />
            ))}
          </div>
        </div>

        <div className="mb-8 overflow-x-auto">
          <h2 className="text-2xl font-bold mb-4">Planeamento Diário</h2>

          <table className="w-full border-collapse overflow-hidden rounded-2xl">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Hora</th>
                <th className="p-3">Tarefa</th>
                <th className="p-3">Prioridade</th>
                <th className="p-3">Concluído</th>
              </tr>
            </thead>

            <tbody>
              {horas.map((hora, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 font-medium">{hora}</td>

                  <td className="p-3">
                    <input
                      type="text"
                      placeholder="Adicionar tarefa"
                      className="w-full border rounded-lg p-2"
                    />
                  </td>

                  <td className="p-3">
                    <select className="border rounded-lg p-2 w-full">
                      <option>Alta</option>
                      <option>Média</option>
                      <option>Baixa</option>
                    </select>
                  </td>

                  <td className="p-3 text-center">
                    <input type="checkbox" className="w-5 h-5" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
