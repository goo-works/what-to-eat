"use client";

import { createContext, useContext, useState } from "react";
import type { User } from '@/types/index'
import { getUser, saveUser, getCurrentUserId, saveCurrentUserId } from '@/utils/authStorage'


type UserContextType = {
  users: User[]
  currentId: string | null
  setCurrentId: (id: string) => void
  registerNewUser: (newUser: User) => void
  updateUserInfo: (userId: string, updatedUsers: Partial<User>) => Promise<void>
}

type UserContextProps = {
  children: React.ReactNode
}

export const UserContext = createContext<UserContextType | null>(null)

export function UserProvider( { children } : UserContextProps ) {

  const [users, setUsers] = useState<User[]>(() => {
    const saved = getUser();
    return Array.isArray(saved) ? saved : [];
  })

  const [currentId, setCurrentIdState] = useState<string | null>(() => {
    return getCurrentUserId();
  })

  const setCurrentId = (id: string) => {
    setCurrentIdState(id)
    saveCurrentUserId(id)
  }

  const registerNewUser = (newUser: User) => {
    setUsers((prev) => {
      const updated = [...prev, newUser];
      saveUser(updated);
      return updated;
    })
  }

  const updateUserInfo = async (userId: string, updatedUsers: Partial<User>) => {
    setUsers((prev) => {
      const updated = prev.map((user) => user.userId === userId ? {...user, ...updatedUsers} : user)
      saveUser(updated)
      return updated
    })
  }
  return (
    <UserContext.Provider
    value={{
      users,
      currentId,
      setCurrentId,
      registerNewUser,
      updateUserInfo
    }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if(!context) {
    throw new Error("useUserを使うためには、UserProviderを囲んでください")
  }
  return context
}