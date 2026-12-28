import { ref, watch } from 'vue'

// Only persist bounded, non-sensitive figure controls in shareable URLs.
export function figureNumber(name, initial, min, max) {
  const raw = new URL(location.href).searchParams.get(name)
  const value = Number(raw)
  const state = ref(raw && Number.isInteger(value) && value >= min && value <= max ? value : initial)
  watch(state, next => {
    const url = new URL(location.href)
    if (next === initial) url.searchParams.delete(name)
    else url.searchParams.set(name, next)
    history.replaceState(null, '', url)
  })
  return state
}
