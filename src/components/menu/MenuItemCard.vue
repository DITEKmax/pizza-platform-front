<script setup>
import { computed } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

defineEmits(['archive', 'delete'])

const canArchive = computed(() => Boolean(props.item?._links?.archive))

function formatPrice(price) {
  return Number(price).toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  })
}
</script>

<template>
  <BaseCard class="menu-item">
    <h3 class="menu-item__title">{{ item.name }}</h3>

    <dl class="menu-item__props">
      <div class="menu-item__row">
        <dt>Цена</dt>
        <dd>{{ formatPrice(item.price) }}</dd>
      </div>
      <div class="menu-item__row">
        <dt>Состав</dt>
        <dd>{{ item.description }}</dd>
      </div>
      <div class="menu-item__row">
        <dt>Артикул</dt>
        <dd>{{ item.id }}</dd>
      </div>
      <div class="menu-item__row">
        <dt>Статус</dt>
        <dd><span class="menu-item__badge">в продаже</span></dd>
      </div>
    </dl>

    <div class="menu-item__actions">
      <BaseButton variant="danger" @click="$emit('delete', item)">Удалить</BaseButton>
      <BaseButton v-if="canArchive" variant="ghost" @click="$emit('archive', item)">
        В архив
      </BaseButton>
    </div>
  </BaseCard>
</template>

<style scoped>
.menu-item__title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
}

.menu-item__props {
  margin: 0 0 0.9rem;
}

.menu-item__row {
  display: flex;
  gap: 0.5rem;
  padding: 0.15rem 0;
}

.menu-item__row dt {
  flex: 0 0 5.5rem;
  font-weight: 600;
  color: var(--color-ink-soft);
}

.menu-item__row dd {
  margin: 0;
}

.menu-item__badge {
  display: inline-block;
  padding: 0.1rem 0.55rem;
  border-radius: 999px;
  font-size: 0.78rem;
  color: #fff;
  background: var(--color-basil);
}

.menu-item__actions {
  display: flex;
  gap: 0.6rem;
}

@media (max-width: 520px) {
  .menu-item__actions {
    flex-direction: column;
  }
  .menu-item__actions :deep(.btn) {
    width: 100%;
  }
}
</style>
