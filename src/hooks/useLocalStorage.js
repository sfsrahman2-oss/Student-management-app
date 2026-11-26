import { useEffect, useState } from 'react'

// Works like useState for a list, but keeps the list in LocalStorage.
export default function useLocalStorage(key) {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items))
    } catch {
      // Storage can be full or blocked. The app still works without saving.
    }
  }, [key, items])

  return [items, setItems]
}
