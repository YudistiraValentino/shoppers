import { useContext, useState } from 'react';
import { X } from 'lucide-react'; // Import ikon 'X'
import { CartContext } from '../context/CartContext';
import CheckoutModal from '../components/checkout/CheckoutModal';

const CartPage = () => {
  // 1. Ambil fungsi removeFromCart dari context
  const { cartItems, removeFromCart } = useContext(CartContext);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <>
      <div className="container mx-auto mt-8 px-4">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        {cartItems.length > 0 ? (
          <div>
            {cartItems.map((item) => (
              // Gunakan cartItemId yang unik sebagai key
              <div key={item.cartItemId} className={`flex items-center gap-4 mb-4 p-4 border rounded-md transition-colors
                ${item.status === 'success' ? 'bg-green-100 border-green-300' : 'bg-orange-100 border-orange-300'}`}>
                
                <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md"/>
                
                <div className="flex-grow">
                  <h2 className="font-bold">{item.name}</h2>
                  <p className="text-sm text-gray-600">Size: {item.selectedSize} | Color: {item.selectedColor}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>

                <div className="text-right">
                  <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>

                {/* 2. Tambahkan tombol remove di sini */}
                <button 
                  onClick={() => removeFromCart(item.cartItemId)} 
                  className="ml-4 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ))}

            {/* Total Belanja */}
            <div className="mt-6 p-4 bg-gray-50 rounded-md text-right">
              <h3 className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</h3>
            </div>

            <button onClick={() => setCheckoutOpen(true)} className="w-full bg-black text-white py-3 font-semibold hover:bg-gray-800 mt-4 rounded-md">
              PROCEED TO CHECKOUT
            </button>
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
};

export default CartPage;