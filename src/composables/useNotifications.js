import { ref, onMounted, onUnmounted } from 'vue'

export function useNotifications(onNotification) {
  const WS_URL = 'ws://localhost:8084/ws/notifications'

  const connected = ref(false)
  let socket = null
  let reconnectTimer = null
  let closedByUs = false

  function connect() {
    try {
      socket = new WebSocket(WS_URL)
    } catch {
      scheduleReconnect()
      return
    }

    socket.onopen = () => {
      connected.value = true
    }

    socket.onmessage = (event) => {
      let data
      try {
        data = JSON.parse(event.data)
      } catch {
        return
      }
      if (data.type !== 'NOTIFICATION') return

      onNotification({
        title: data.title ?? 'Уведомление',
        description: data.description ?? '',
        level: data.level ?? 'info',
      })
    }

    socket.onclose = () => {
      connected.value = false
      if (!closedByUs) scheduleReconnect()
    }

    socket.onerror = () => {
      socket?.close()
    }
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer)
    reconnectTimer = setTimeout(connect, 3000)
  }

  onMounted(connect)

  onUnmounted(() => {
    closedByUs = true
    clearTimeout(reconnectTimer)
    socket?.close()
  })

  return { connected }
}
