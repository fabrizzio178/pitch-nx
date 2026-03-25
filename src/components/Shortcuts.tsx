

type Shortcut = {
  id: string;
  label: string;
  emoji: string;
  content: React.ReactNode;
};

interface ShortcutsProps {
  onShortcutClick: (shortcut: Shortcut) => void;
}

export const Shortcuts: React.FC<ShortcutsProps> = ({ onShortcutClick }) => {
  const items: Shortcut[] = [
    {
      id: 'carrera',
      label: 'Carrera',
      emoji: '🎓',
      content: (
        <div className="mt-4 flex flex-col">
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">📚</span>
            <span><span className="font-bold">Analista Universitario en Sistemas</span> (UTN).</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🗝️</span>
            <span><span className="font-bold">En curso</span> - 4to año de Ingeniería.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">⚡</span>
            <span><span className="font-bold">Diferencial:</span> Apasionado por hacer que las cosas pasen. La ejecución lo es todo.</span>
          </div>
        </div>
      )
    },
    {
      id: 'proyectos',
      label: 'Desafíos',
      emoji: '⚡',
      content: (
        <div className="mt-4 flex flex-col">
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🏟️</span>
            <span><span className="font-bold">Gran Desafío:</span> Pasar del entorno académico a la cancha grande.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🧠</span>
            <span><span className="font-bold">Desafío (im)posible:</span> Pasar de resolver problemas para decenas de usuarios a impactar en la vida de mas de 9.5 millones de clientes.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">💡</span>
            <span><span className="font-bold">Objetivo:</span> Crear productos que generen verdadero Alivio en el usuario.</span>
          </div>
        </div>
      )
    },
    {
      id: 'inspiracion',
      label: 'Inspiración',
      emoji: '🏎️',
      content: (
        <div className="mt-4 flex flex-col">
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">❤️</span>
            <span><span className="font-bold">Mi motor:</span> Mis viejos y su resiliencia.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🤖</span>
            <span><span className="font-bold">Visión:</span> Resolver el día a día de muchas personas utilizando herramientas como IA.</span>
          </div>
        </div>
      )
    },
    {
      id: 'flux',
      label: 'Por qué Flux',
      emoji: '🧡',
      content: (
        <div className="mt-4 flex flex-col">
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🫂</span>
            <span><span className="font-bold">Calidad humana:</span> Me identifico con los valores de la empresa y el ambiente de trabajo que transmiten.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🧬</span>
            <span><span className="font-bold">ADN Naranja:</span> Mi hermano es parte de ingeniería hace 5 años, conozco desde adentro cómo trabajan y el valor real que le dan a la ejecución.</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl mb-3 text-gray-800 text-base flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5 shrink-0">🔥</span>
            <span><span className="font-bold">Meta:</span> Aportar valor desde el día uno.</span>
          </div>
        </div>
      )
    },
  ];

  return (
    <section className="mb-8">
      <div className="grid grid-cols-4 gap-4 px-2">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col items-center gap-2">
            <button
              onClick={() => onShortcutClick(item)}
              className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded-full hover:bg-gray-300 transition-colors shadow-sm active:scale-95"
              aria-label={`Abrir detalle de ${item.label}`}
            >
              <span className="text-3xl">{item.emoji}</span>
            </button>
            <span className="text-[10px] font-medium text-gray-500 text-center tracking-wide uppercase">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
