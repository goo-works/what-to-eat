import type { User } from '@/types/index'

// 【全員分】配列用
const ALL_USERS_KEY = "all_users_list"
// 【自分1人分】オブジェクト用
const AUTH_USER_KEY = "current_auth_user"
 // 【自分のID】文字列用
const CURRENT_ID_KEY = "current_user_id"

export const saveUser = (value: User[]) => {
  localStorage.setItem(ALL_USERS_KEY, JSON.stringify(value))
}

export const getUser = () : User[] => {

  if(typeof window === 'undefined') {
    return [];
  }

  const savedUsers = localStorage.getItem(ALL_USERS_KEY)
  if(!savedUsers) {
    return []
  }
  try {
    const parsed = JSON.parse(savedUsers)
    return Array.isArray(parsed) ? (parsed as User[]) : []
  } catch (error) {
    console.error("全ユーザーデータのパースに失敗しました:", error);
    localStorage.removeItem(AUTH_USER_KEY)
    return []
  }
}

export const removeUser = (): void => {
  localStorage.removeItem(ALL_USERS_KEY)
}

export const saveAuthUser = (value: User): void => {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(value))
}

export const getAuthUser = (): User | null => {

  if(typeof window === 'undefined') {
    return null;
  }

  const savedUser = localStorage.getItem(AUTH_USER_KEY)
  
  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser) as User
  } catch (error) {
    console.error("認証ユーザーデータのパースに失敗しました:", error)
    removeAuthUser()
    return null
  }
}

export const removeAuthUser = (): void => {
  localStorage.removeItem(AUTH_USER_KEY)
}

export const getCurrentUserId = (): string | null => {
  if(typeof window === 'undefined') {
    return null;
  }
  return localStorage.getItem(CURRENT_ID_KEY)
}

export const saveCurrentUserId = (userId: string) : void => {
  localStorage.setItem(CURRENT_ID_KEY, userId)
}

export const removeCurrentUserId = (): void => {
  localStorage.removeItem(CURRENT_ID_KEY)
}