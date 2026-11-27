import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'kerala-trails:saved'
const SavedContext = createContext(null)

function readSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState(readSaved)

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(savedIds))
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [savedIds])

  // Keep multiple open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setSavedIds(readSaved())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const value = useMemo(
    () => ({ savedIds, toggleSaved, isSaved: (id) => savedIds.includes(id), count: savedIds.length }),
    [savedIds, toggleSaved]
  )

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}

export function useSaved() {
  const ctx = useContext(SavedContext)
  if (!ctx) throw new Error('useSaved must be used inside <SavedProvider>')
  return ctx
}
