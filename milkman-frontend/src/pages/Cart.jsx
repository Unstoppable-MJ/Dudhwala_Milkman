import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [orderDone, setOrderDone] = useState(false);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      // Prepared data for the new Order/OrderItem structure
      const orderData = {
        payment_method: paymentMethod,
        items: cart.map(item => ({
          product: item.id,
          quantity: item.quantity
        }))
      };

      await api.post('/order/buy/', orderData);
      clearCart();
      setOrderDone(true);
    } catch (err) {
      console.error("Checkout failed", err);
      alert("Checkout failed. Please check stock availability.");
    } finally {
      setLoading(false);
    }
  };

  if (orderDone) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-6 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl shadow-lg border border-green-200">
          🎉
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900">Order Placed Successfully!</h2>
          <p className="text-slate-500 max-w-sm mx-auto">Your fresh products are on their way. You can track your order in your profile.</p>
        </div>
        <Button onClick={() => window.location.href = '/shop'} size="lg" className="rounded-2xl px-12">
          Back to Shop
        </Button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
        <span className="text-7xl">🛒</span>
        <h2 className="text-2xl font-bold text-slate-800">Your cart is empty</h2>
        <p className="text-slate-400">Looks like you haven't added anything yet.</p>
        <Button onClick={() => window.location.href = '/shop'} variant="outline" className="mt-4 rounded-xl">
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-12 items-start">
      {/* Items List */}
      <div className="lg:col-span-2 space-y-10">
        <h1 className="text-4xl font-black text-slate-900 mb-12">Your Cart</h1>
        {cart.map((item) => (
          <Card key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-8 bg-white border-[#FFCDC9] rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group hover:shadow-coral/5 transition-all duration-300">
            <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl">🥛</div>
              )}
            </div>

            <div className="flex-1 space-y-1 text-center sm:text-left">
              <h3 className="font-bold text-slate-800 text-lg">{item.name}</h3>
              <p className="text-sm text-slate-400 font-medium tracking-tight uppercase">{item.category_name}</p>
              <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-10 h-10 rounded-xl bg-[#FFCDC9] text-[#333] flex items-center justify-center hover:bg-[#FDACAC] transition-all duration-200 shadow-sm font-bold"
                >-</button>
                <span className="font-extrabold text-slate-800 w-6 text-center text-lg">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-[#FFCDC9] text-[#333] flex items-center justify-center hover:bg-[#FDACAC] transition-all duration-200 shadow-sm font-bold"
                >+</button>
              </div>
            </div>

            <div className="text-right space-y-2">
              <p className="font-black text-2xl text-[#FD7979]">₹{item.price * item.quantity}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[#FD7979] text-sm font-bold hover:text-[#FDACAC] transition-colors"
              >
                Remove
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Side */}
      <div className="space-y-6 sticky top-24">
        <Card className="p-8 space-y-8 bg-[linear-gradient(135deg,#FEEAC9_0%,#FFCDC9_60%,#FDACAC_100%)] text-slate-800 border-none shadow-premium rounded-[24px]">
          <h2 className="text-2xl font-black text-slate-900">Order Summary</h2>

          <div className="space-y-4 text-slate-700 font-medium">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-slate-900 font-bold">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-[#FD7979] font-black">FREE</span>
            </div>
            <hr className="border-pastel-peach/50" />
            <div className="flex justify-between text-2xl font-black text-slate-900 pt-2">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Payment Method</p>
            <div className="grid grid-cols-1 gap-3">
              {['COD', 'Online'].map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`px-5 py-4 rounded-xl border-2 transition-all flex items-center justify-between font-bold bg-white ${paymentMethod === method
                    ? 'border-[#FDACAC] bg-[#FFCDC9] text-[#FD7979]'
                    : 'border-[#FDACAC]/30 text-slate-500 hover:border-[#FDACAC]'
                    }`}
                >
                  <span>{method === 'COD' ? 'Cash on Delivery' : 'Online Payment'}</span>
                  {paymentMethod === method && <Badge variant="glass" className="bg-white/60 border-none text-[#FD7979]">Selected</Badge>}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full py-4 text-xl font-black rounded-[12px] shadow-[0_8px_20px_rgba(253,121,121,0.25)]"
            variant="primary"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Place Order Now'}
          </Button>

          <p className="text-[11px] text-slate-500 text-center font-medium leading-relaxed">
            By placing your order, you agree to our <br />
            <span className="text-[#FD7979] cursor-pointer hover:underline">Terms of Service</span>.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Cart;