"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { INITIAL_USER_CONFIG } from '@/types/index'
import type { User } from '@/types/index'

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen : boolean;
  logout: () => Promise<void>;
  setIsAuthModalOpen : React.Dispatch<React.SetStateAction<boolean>>;
}

type AuthContextProps = {
  children: React.ReactNode
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider( { children } : AuthContextProps ) {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const isAuthenticated = user !== null;
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if(firebaseUser) {
        const appUser: User = {
          ...INITIAL_USER_CONFIG,
          email: firebaseUser.email ?? '',
        };
        setUser(appUser);
        setIsAuthModalOpen(false);
      } else {
        setUser(null)
      }
      setIsLoading(false);
    })
    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };
  
  return (
    <AuthContext.Provider
    value={{
      user,
      isAuthenticated,
      isLoading,
      logout,
      isAuthModalOpen,
      setIsAuthModalOpen
    }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth は AuthProvider の中で使ってください');
  return context;
}