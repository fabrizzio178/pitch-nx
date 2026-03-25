

type Transaction = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  status: string;
};

export const Transactions: React.FC = () => {
  const transactions: Transaction[] = [
    { id: '1', emoji: '🎓', title: 'Título Analista en Sistemas', subtitle: 'Universidad Tecnológica Nacional', status: 'Aprobado' },
    { id: '2', emoji: '⚙️', title: 'Domus (Gestión de Propiedades)', subtitle: 'Diseño y desarrollo de lógica de negocio', status: 'Nota: 10/10' },
    { id: '3', emoji: '📱', title: 'Picadito (App de Reservas)', subtitle: 'Creación del producto de punta a punta', status: 'MVP Funcional' },
  ];

  return (
    <section className="mb-8">
      <h3 className="text-gray-800 font-bold mb-4 text-lg">Últimos hitos</h3>
      <div className="bg-white rounded-3xl p-4 shadow-sm flex flex-col">
        {transactions.map((tx, index) => (
          <div key={tx.id} className={`flex items-center justify-between py-3 ${index < transactions.length - 1 ? 'border-b border-gray-100' : ''}`}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0">
                <span className="text-2xl">{tx.emoji}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 text-sm leading-tight">{tx.title}</span>
                <span className="text-gray-500 text-xs mt-0.5">{tx.subtitle}</span>
              </div>
            </div>
            <div className="flex items-center shrink-0 ml-2">
              <span className="text-green-600 font-semibold text-sm">
                {tx.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
