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
      // тело пустое или не JSON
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

function unwrapMenuItems(data) {
  const list = data?._embedded?.menuItems ?? []
  return list.map((item) => ({ ...item, _links: item._links ?? {} }))
}

export async function fetchMenu() {
  const data = await request('/api/menu?size=200')
  return unwrapMenuItems(data)
}

export async function createMenuItem({ name, description, price }) {
  return request('/api/menu', {
    method: 'POST',
    body: JSON.stringify({
      name,
      description,
      price: Number(price),
      available: true,
    }),
  })
}

export async function archiveMenuItem(item) {
  const href = item?._links?.archive?.href
  const body = JSON.stringify({ available: false })
  if (href) {
    return requestByUrl(href, { method: 'PATCH', body })
  }
  return request(`/api/menu/${item.id}`, { method: 'PATCH', body })
}

export async function restoreMenuItem(id) {
  return request(`/api/menu/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ available: true }),
  })
}

export async function deleteMenuItem(item) {
  const href = item?._links?.self?.href
  if (href) {
    return requestByUrl(href, { method: 'DELETE' })
  }
  return request(`/api/menu/${item.id}`, { method: 'DELETE' })
}
