import { useState } from 'react'

const DEFAULT_ITEMS = [
  { id: '1', label: 'Item one' },
  { id: '2', label: 'Item two' },
]

/**
 * Options may be extended later (e.g. custom item renderer, persistence key)
 * without changing the return shape for existing consumers.
 */
export function useShell(options = {}) {
  const [items] = useState(options.initialItems ?? DEFAULT_ITEMS)
  const title = options.title ?? 'App Shell'
  const getItemKey = options.getItemKey ?? ((item) => item.id)

  return {
    title,
    items,
    getItemKey,
  }
}
