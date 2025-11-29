import { auth, db } from '@/firebaseConfig';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface Transaction {
  id: string;
  date: Date;
  bank: string;
  account: string;
  amount: string;
  fee: string;
  status: 'Pending' | 'Completed' | 'Failed';
}

interface BalanceContextType {
  balance: number;
  transactions: Transaction[];
  updateBalance: (amount: number) => void;
  addTransaction: (transaction: Transaction) => void;
  isLoading: boolean;
}

const BalanceContext = createContext<BalanceContextType | undefined>(undefined);

export function BalanceProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setIsLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setBalance(data.balance || 2000);
        
        const txns = (data.balanceTransactions || []).map((tx: any) => ({
          ...tx,
          date: new Date(tx.date)
        }));
        setTransactions(txns);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const saveBalance = async (newBalance: number) => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { balance: newBalance }, { merge: true });
    } catch (error) {}
  };

  const saveTransactions = async (txns: Transaction[]) => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { balanceTransactions: txns }, { merge: true });
    } catch (error) {}
  };

  const updateBalance = (amount: number) => {
    const newBalance = balance + amount;
    setBalance(newBalance);
    saveBalance(newBalance);
  };

  const addTransaction = (transaction: Transaction) => {
    const updated = [transaction, ...transactions];
    setTransactions(updated);
    saveTransactions(updated);
  };

  return (
    <BalanceContext.Provider value={{ balance, transactions, updateBalance, addTransaction, isLoading }}>
      {children}
    </BalanceContext.Provider>
  );
}

export const useBalance = () => {
  const context = useContext(BalanceContext);
  if (!context) throw new Error('useBalance must be used within BalanceProvider');
  return context;
};