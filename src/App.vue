<script setup>
import { ref, onMounted, provide } from 'vue'
import MenuView from '@/components/menu/MenuView.vue'
import OrdersSection from '@/components/orders/OrdersSection.vue'
import AppToast from '@/components/ui/AppToast.vue'
import { useMenu } from '@/composables/useMenu.js'
import { useOrders } from '@/composables/useOrders.js'
import { useToast } from '@/composables/useToast.js'
import { useNotifications } from '@/composables/useNotifications.js'

const tabs = [
  { id: 'menu', label: 'Меню' },
  { id: 'orders', label: 'Заказы' },
]
const activeTab = ref('menu')

const menu = useMenu()
const orders = useOrders()
const { toasts, showToast, removeToast } = useToast()

provide('menu', menu)
provide('orders', orders)
provide('showToast', showToast)

const { connected } = useNotifications((n) => {
  showToast(n.description, n.level, n.title)
})

onMounted(() => {
  menu.reload()
  orders.reload()
})
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <div class="brand">
        <span class="brand__mark">●</span>
        <span class="brand__name">Pizzeria</span>
      </div>

      <nav class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['tabs__btn', { 'tabs__btn--active': activeTab === tab.id }]"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </nav>

      <span class="live" :class="{ 'live--on': connected }">
        <span class="live__dot"></span>
        {{ connected ? 'онлайн' : 'офлайн' }}
      </span>
    </div>
  </header>

  <main class="content">
    <Transition name="fade" mode="out-in">
      <MenuView v-if="activeTab === 'menu'" key="menu" />
      <OrdersSection v-else key="orders" />
    </Transition>
  </main>

  <AppToast :toasts="toasts" @dismiss="removeToast" />
</template>

<style scoped>
.topbar {
  background: var(--color-tomato);
  box-shadow: var(--shadow);
}
.topbar__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.7rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.brand__mark {
  color: var(--color-crust);
  font-size: 1.1rem;
}
.brand__name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
  color: #fff;
  letter-spacing: -0.01em;
}

.tabs {
  display: flex;
  gap: 0.3rem;
  margin-left: 0.5rem;
}
.tabs__btn {
  padding: 0.4rem 1rem;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;
}
.tabs__btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
.tabs__btn--active {
  background: #fff;
  color: var(--color-tomato);
}

.live {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.85);
}
.live__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
}
.live--on .live__dot {
  background: #7ee08a;
  box-shadow: 0 0 0 3px rgba(126, 224, 138, 0.3);
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 520px) {
  .topbar__inner {
    flex-wrap: wrap;
    gap: 0.75rem;
    padding: 0.7rem 1rem;
  }
  .live {
    margin-left: 0;
  }
  .content {
    padding: 1rem;
  }
}
</style>
