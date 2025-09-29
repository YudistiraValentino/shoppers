import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { processCheckout } = useContext(CartContext);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    processCheckout();
    alert('Payment Success!');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <form onSubmit={handleSubmit}>
          {/* Form sederhana */}
          <div className="mb-4">
            <label>Nama Lengkap</label>
            <input type="text" required className="w-full border p-2 mt-1"/>
          </div>
          <div className="mb-4">
            <label>Alamat Pengiriman</label>
            <textarea required className="w-full border p-2 mt-1"></textarea>
          </div>
          <button type="submit" className="w-full bg-black text-white py-3">PAY NOW</button>
          <button type="button" onClick={onClose} className="w-full mt-2">Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;