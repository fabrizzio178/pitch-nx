

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between pb-6 pt-4 px-1">
      <h1 className="text-gray-700 text-lg flex items-center gap-1">
        Hola, <span className="font-bold">Fabri</span> <span className="text-xl">👋</span>
        <span className="italic font-extrabold text-[#FF5A00] ml-1">FLUX</span>
      </h1>
      <div className="flex items-center h-10 px-2 rounded-full border border-gray-100 shadow-sm bg-white">
        <img src="/nx-logo.png" alt="NX" className="h-6 object-contain" />
      </div>
    </header>
  );
};
