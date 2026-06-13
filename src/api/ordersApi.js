const BASE_URL = 'http://localhost:8080'

async function request(path, options = {}) {
  const response = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    let message = `Ошибка ${response.status}`
    try {
      const body = await response.json()
      if (body?.message) message = body.message
    } catch {
      /* пусто */
    }
    throw new Error(message)
  }
  if (response.status === 204) return null
  return response.json()
}

async function requestByUrl(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    let message = `Ошибка ${response.status}`
    try {
      const body = await response.json()
      if (body?.message) message = body.message
    } catch {
      /* пусто */
    }
    throw new Error(message)
  }
  if (response.status === 204) return null
  return response.json()
}

function unwrapOrders(data) {
  const list = data?._embedded?.orders ?? []
  return list.map((order) => ({ ...order, _links: order._links ?? {} }))
}

export async function fetchOrders(status = '') {
  const query = status ? `&status=${status}` : ''
  const data = await request(`/api/orders?size=200${query}`)
  return unwrapOrders(data)
}

export async function createOrder(payload) {
  return request('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function cancelOrder(order) {
  const href = order?._links?.cancel?.href
  if (href) {
    return requestByUrl(href, { method: 'POST' })
  }
  return request(`/api/orders/${order.id}/cancel`, { method: 'POST' })
}
