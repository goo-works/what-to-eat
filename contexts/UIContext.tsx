"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from 'react';

type UIContextType = {
  showAllTooltips: boolean;
  setShowAllTooltips: React.Dispatch<React.SetStateAction<boolean>>;
  formatDate: (dateString: string) => string;
  formatRelativeTime: (dateString: string) => string;
}

const UIContext = createContext<UIContextType | null>(null);

export function UIProvider({ children } : { children: ReactNode}) {
  const [showAllTooltips, setShowAllTooltips] = useState<boolean>(false)

  function formatDate(dateString: string) {

    const date = new Date(dateString)
      return date.toLocaleString("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).replace(/\//g, "-")
  }

  function formatRelativeTime(dateString: string) {
    
    const now = new Date()
    const past = new Date(dateString)
    
    const diffMs = now.getTime() - past.getTime()
    const diffSec = Math.floor(diffMs / 1000)
    const diffMin = Math.floor(diffSec / 60)
    const diffHour = Math.floor(diffMin / 60)
    const diffDay = Math.floor(diffHour / 24)
    
    if(diffSec < 60) return "今"
    if(diffMin < 60) return `${diffMin}分前`
    if(diffHour < 24) return `${diffHour}時間前`
    if(diffDay < 7) return `${diffDay}日前`
    
    const d = past
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const dd = String(d.getDate()).padStart(2, "0")
    const hh = String(d.getHours()).padStart(2, "0")
    const min = String(d.getMinutes()).padStart(2, "0")
    
    return `${yyyy}-${mm}-${dd} ${hh}:${min}`
  }


  return (
    <UIContext.Provider
    value={{
      showAllTooltips,
      setShowAllTooltips,
      formatDate,
      formatRelativeTime
    }}
    >
      {children}
    </UIContext.Provider>
  )
}

export function useUI() {
  const context = useContext(UIContext)
  if(!context) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return context;
}