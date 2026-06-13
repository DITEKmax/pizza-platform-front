<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { computed } from 'vue'
import OrderStatusBadge from './OrderStatusBadge.vue'

const props = defineProps({
  order: { type: Object, required: true },
})

defineEmits(['cancel'])

const canCancel = computed(() => Boolean(props.order?._links?.cancel))

function formatPrice(value) {
  return Number(value).toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  })
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <BaseCard class="order">
    <header class="order__head">
      <div>
        <span class="order__number">Заказ №{{ order.id }}</span>
        <span class="order__date">{{ formatDate(order.createdAt) }}</span>
      </div>
      <OrderStatusBadge :status="order.status" />
    </header>

    <ul class="order__items">
      <li v-for="(item, idx) in order.items" :key="idx" class="order__item">
        <span class="order__item-name">{{ item.pizzaName }}</span>
        <span class="order__item-qty">×{{ item.quantity }}</span>
        <span class="order__item-sum">{{ formatPrice(item.unitPrice * item.quantity) }}</span>
      </li>
    </ul>

    <div class="order__total">
      <span>Итого ({{ order.totalQuantity }} шт.)</span>
      <strong>{{ formatPrice(order.totalPrice) }}</strong>
    </div>

    <dl class="order__meta">
      <div>
        <dt>Адрес</dt>
        <dd>{{ order.deliveryAddress }}</dd>
      </div>
      <div>
        <dt>Телефон</dt>
        <dd>{{ order.phoneNumber }}</dd>
      </div>
      <div>
        <dt>Клиент</dt>
        <dd>#{{ order.customerId }}</dd>
      </div>
    </dl>

    <BaseButton
      v-if="canCancel"
      variant="danger"
      class="order__cancel"
      @click="$emit('cancel', order)"
    >
      Отменить заказ
    </BaseButton>
  </BaseCard>
</template>

<style scoped>
.order__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}
.order__number {
  display: block;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.05rem;
}
.order__date {
  font-size: 0.8rem;
  color: var(--color-ink-soft);
}

.order__items {
  list-style: none;
  padding: 0;
  margin: 0 0 0.6rem;
  border-top: 1px dashed var(--color-line);
  border-bottom: 1px dashed var(--color-line);
}
.order__item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 0.6rem;
  padding: 0.35rem 0;
  font-size: 0.9rem;
}
.order__item-qty {
  color: var(--color-ink-soft);
}
.order__item-sum {
  font-variant-numeric: tabular-nums;
}

.order__total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.85rem;
  font-size: 0.95rem;
}
.order__total strong {
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.order__meta {
  margin: 0 0 0.9rem;
  font-size: 0.85rem;
}
.order__meta > div {
  display: flex;
  gap: 0.5rem;
  padding: 0.1rem 0;
}
.order__meta dt {
  flex: 0 0 4.5rem;
  color: var(--color-ink-soft);
}
.order__meta dd {
  margin: 0;
}

.order__cancel {
  width: 100%;
}
</style>
