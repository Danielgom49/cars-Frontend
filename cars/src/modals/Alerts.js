import { useEffect } from 'react';

const Alerts = ({ message, onClose, type = 'error' }) => {
  // Cierra automáticamente después de 5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'error' ? 'bg-red-500' : 'bg-green-500';
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className={`${bgColor} text-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4`}>
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold">
            {type === 'error' ? 'Error' : 'Éxito'}
          </h3>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-200 text-xl"
          >
            &times;
          </button>
        </div>
        <p className="mt-2">{message}</p>
      </div>
    </div>
  );
};

export default Alerts;