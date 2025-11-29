import { auth, db } from '@/firebaseConfig';
import {
  createUserWithEmailAndPassword,
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserType = 'USER' | 'SELLER' | 'DRIVER';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  type: UserType;
  phone?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  login: (email: string, password: string) => Promise<void>;
  setUserData: (userData: User) => void; // ✅ ADDED THIS
  logout: () => Promise<void>;
  signUp: (email: string, password: string, username: string, name: string, type: UserType) => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        // Fetch user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as User);
        }
      } else {
        setUser(null);
      }
      
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async (email: string, password: string, username: string, name: string, type: UserType) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const userData: User = {
      id: uid,
      username,
      name,
      email,
      type,
    };

    // Create user document with initial data
    await setDoc(doc(db, 'users', uid), {
      ...userData,
      products: [
        { id: "1", menuNumber: "A101", name: "Paa (Chicken Leg)", price: 129, stock: 25, icon: "🍗", image: "🍗" },
        { id: "2", menuNumber: "A102", name: "Pecho (Chicken Breast)", price: 149, stock: 8, icon: "🍖", image: "🍖" },
        { id: "3", menuNumber: "A103", name: "Halo-Halo", price: 79, stock: 0, icon: "🍨", image: "🍨" },
        { id: "4", menuNumber: "A104", name: "Pork BBQ Meal", price: 99, stock: 15, icon: "🥩", image: "🥩" },
        { id: "5", menuNumber: "A105", name: "Inasal Family Platter", price: 599, stock: 5, icon: "🍛", image: "🍛" },
      ],
      cart: [],
      transactions: [],
      balance: 20000.00,
      balanceTransactions: [
        { id: 'TX001', date: new Date(Date.now() - 86400000).toISOString(), bank: 'GCash', account: '0917XXXXXXX', amount: '500.00', fee: '2.50', status: 'Completed' },
        { id: 'TX002', date: new Date(Date.now() - 3600000 * 5).toISOString(), bank: 'BPI', account: '123456XXXX', amount: '2500.00', fee: '12.50', status: 'Completed' },
        { id: 'TX003', date: new Date(Date.now() - 3600000).toISOString(), bank: 'BDO', account: '987654XXXX', amount: '10000.00', fee: '50.00', status: 'Pending' },
      ],
      createdAt: new Date().toISOString(),
    });

    setUser(userData);
  };

  // ✅ ADDED THE CORRECT LOGIN FUNCTION
  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    // onAuthStateChanged will handle setting the user state
  };

  // ✅ RENAMED THE OLD LOGIN FUNCTION
  const setUserData = (userData: User) => {
    setUser(userData);
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
  };

  const updateUser = async (userData: Partial<User>) => {
    if (!firebaseUser) return;

    const updatedUser = { ...user, ...userData } as User;
    await setDoc(doc(db, 'users', firebaseUser.uid), updatedUser, { merge: true });
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      firebaseUser, 
      login, 
      setUserData, // ✅ ADDED THIS
      logout, 
      signUp, 
      updateUser, 
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
