import { ref, computed } from 'vue'
import {
  fetchMenu,
  createMenuItem,
  archiveMenuItem,
  restoreMenuItem,
  deleteMenuItem,
} from '@/api/menuApi.js'

export function useMenu() {
  const items = ref([])
  const loading = ref(false)
  const error = ref('')

  const activeItems = computed(() => items.value.filter((i) => i.available))
  const archivedItems = computed(() => items.value.filter((i) => !i.available))

  async function reload() {
    loading.value = true
    error.value = ''
    try {
      items.value = await fetchMenu()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function create(payload) {
    await createMenuItem(payload)
    await reload()
  }

  async function archive(item) {
    await archiveMenuItem(item)
    await reload()
  }

  async function restore(id) {
    await restoreMenuItem(id)
    await reload()
  }

  async function remove(item) {
    await deleteMenuItem(item)
    await reload()
  }

  return {
    items,
    loading,
    error,
    activeItems,
    archivedItems,
    reload,
    create,
    archive,
    restore,
    remove,
  }
}
