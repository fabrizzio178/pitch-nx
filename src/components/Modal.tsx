import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, content }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl h-[60vh] rounded-t-[40px] rounded-b-none p-6 pb-12 shadow-2xl relative animate-slide-up flex flex-col">
        {/* Drag handle */}
        <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6 shrink-0"></div>
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label="Cerrar modal"
        >
          <span className="text-gray-500 font-bold leading-none">✕</span>
        </button>
        
        <h3 className="text-2xl font-black text-gray-800 mb-2">{title}</h3>
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          {content}
        </div>
      </div>
    </div>
  );
};
