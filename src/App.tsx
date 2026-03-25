import { useState } from 'react';
import { Header } from './components/Header';
import { MainCard } from './components/MainCard';
import { Shortcuts } from './components/Shortcuts';
import { Transactions } from './components/Transactions';
import { Modal } from './components/Modal';

function App() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; title: string; content: React.ReactNode }>({
    isOpen: false,
    title: '',
    content: null
  });

  const handleShortcutClick = (shortcut: { label: string; content: React.ReactNode }) => {
    setModalState({
      isOpen: true,
      title: shortcut.label,
      content: shortcut.content
    });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans relative overflow-x-hidden">
      <div className="w-full p-4 sm:p-8 max-w-2xl mx-auto pb-16">
        <Header />
        <MainCard />
        <Shortcuts onShortcutClick={handleShortcutClick} />
        <Transactions />
      </div>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        content={modalState.content}
      />
    </div>
  );
}

export default App;
