import { ref, computed } from 'vue'
import { fetchOrders, createOrder, cancelOrder } from '@/api/ordersApi.js'

export function useOrders() {
  const orders = ref([])
  const loading = ref(false)
  const error = ref('')
  const statusFilter = ref('')

  const count = computed(() => orders.value.length)

  async function reload() {
    loading.value = true
    error.value = ''
    try {
      orders.value = await fetchOrders(statusFilter.value)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function setFilter(status) {
    statusFilter.value = status
    return reload()
  }

  async function create(payload) {
    await createOrder(payload)
    await reload()
  }

  async function cancel(order) {
    await cancelOrder(order)
    await reload()
  }

  return {
    orders,
    loading,
    error,
    statusFilter,
    count,
    reload,
    setFilter,
    create,
    cancel,
  }
}
