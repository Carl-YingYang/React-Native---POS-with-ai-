import { auth, db } from '@/firebaseConfig';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  icon: string;
  restaurant?: string;
}

export interface Transaction {
  id: string;
  items: CartItem[];
  total: number;
  cash: number;
  change: number;
  date: Date | string;
  restaurant?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  transactions: Transaction[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  completeTransaction: (cash: number) => void;
  deleteTransaction: (id: string) => void;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setCartItems(data.cart || []);
        
        const txns = (data.transactions || []).map((t: Transaction) => ({
          ...t,
          date: typeof t.date === 'string' ? new Date(t.date) : t.date,
        }));
        setTransactions(txns);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const saveCart = async (cart: CartItem[]) => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { cart }, { merge: true });
    } catch (error) {}
  };

  const saveTransactions = async (txns: Transaction[]) => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { transactions: txns }, { merge: true });
    } catch (error) {}
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    const existing = cartItems.find(i => i.id === item.id);
    const updated = existing
      ? cartItems.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...cartItems, { ...item, quantity: 1 }];
    setCartItems(updated);
    saveCart(updated);
  };

  const removeFromCart = (id: string) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    saveCart(updated);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      const updated = cartItems.map(item => item.id === id ? { ...item, quantity } : item);
      setCartItems(updated);
      saveCart(updated);
    }
  };

  const clearCart = () => {
    setCartItems([]);
    saveCart([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const completeTransaction = (cash: number) => {
    const total = getCartTotal();
    const transaction: Transaction = {
      id: Date.now().toString(),
      items: [...cartItems],
      total,
      cash,
      change: cash - total,
      date: new Date(),
      restaurant: cartItems[0]?.restaurant,
    };
    const updated = [transaction, ...transactions];
    setTransactions(updated);
    saveTransactions(updated);
    clearCart();
  };

  const deleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveTransactions(updated);
  };

  return (
    <CartContext.Provider value={{
      cartItems, transactions, addToCart, removeFromCart, updateQuantity,
      clearCart, getCartTotal, completeTransaction, deleteTransaction, loading
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}