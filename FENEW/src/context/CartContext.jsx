import { createContext, useContext, useEffect, useState } from 'react';
import { addToCart as addToCartApi, getCart, removeFromCart as removeFromCartApi } from '../api/cartApi';
import { AuthContext } from './AuthContext';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = async () => {
    if (!isAuthenticated) {
      setCart({ items: [], totalAmount: 0 });
      return;
    }

    setLoading(true);
    try {
      const data = await getCart();
      setCart(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity) => {
    const data = await addToCartApi({ productId, quantity });
    setCart(data);
  };

  const removeFromCart = async (productId) => {
    const data = await removeFromCartApi(productId);
    setCart(data);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        refreshCart,
        addToCart,
        removeFromCart,
        itemCount: cart.items?.reduce((total, item) => total + item.quantity, 0) ?? 0
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
