import { ref } from 'vue'

let toastId = 0

export function useToast() {
  const toasts = ref([])

  function showToast(message, type = 'info', title = '') {
    const id = ++toastId
    toasts.value.push({ id, message, type, title })
    setTimeout(() => removeToast(id), 4000)
  }

  function removeToast(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { toasts, showToast, removeToast }
}
