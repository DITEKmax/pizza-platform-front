<script setup>
import { inject } from 'vue'
import OrderCard from './OrderCard.vue'
import OrderCreateForm from './OrderCreateForm.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import { STATUS_FILTER_OPTIONS } from '@/constants/orderConstants.js'
import { orderToastText as otext } from '@/constants/orderFormConstants.js'

const orders = inject('orders')
const showToast = inject('showToast')

function onChangeFilter(value) {
  orders.setFilter(value)
}

async function onCancel(order) {
  try {
    await orders.cancel(order)
    showToast?.(otext.cancelled, 'warning')
  } catch (e) {
    showToast?.(e.message, 'error')
  }
}
</script>

<template>
  <div class="orders-layout">
    <section class="orders-layout__main">
      <div class="orders-head">
        <h2 class="section-title">Заказы</h2>
        <BaseSelect
          :model-value="orders.statusFilter.value"
          :options="STATUS_FILTER_OPTIONS"
          class="orders-head__filter"
          @update:model-value="onChangeFilter"
        />
      </div>

      <p v-if="orders.loading.value" class="empty-hint">Загрузка заказов…</p>
      <p v-else-if="orders.error.value" class="orders-error">{{ orders.error.value }}</p>
      <p v-else-if="!orders.orders.value.length" class="empty-hint">
        Заказов нет. Оформите первый через форму справа.
      </p>

      <TransitionGroup v-else name="list" tag="div" class="orders-grid">
        <OrderCard
          v-for="order in orders.orders.value"
          :key="order.id"
          :order="order"
          @cancel="onCancel"
        />
      </TransitionGroup>
    </section>

    <aside class="orders-layout__side">
      <OrderCreateForm />
    </aside>
  </div>
</template>

<style scoped>
.orders-layout {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.orders-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.orders-head__filter {
  min-width: 180px;
}

.orders-grid {
  display: grid;
  gap: 1rem;
}

.orders-error {
  color: var(--color-danger);
  font-weight: 500;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
.list-move {
  transition: transform 0.3s ease;
}

@media (max-width: 900px) {
  .orders-layout {
    grid-template-columns: 1fr;
  }
}
</style>
