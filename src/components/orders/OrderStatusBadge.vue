<script setup>
import { computed } from 'vue'
import { ORDER_STATUS } from '@/constants/orderConstants.js'

const props = defineProps({
  status: { type: String, required: true },
})

const meta = computed(() => ORDER_STATUS[props.status] ?? { label: props.status, tone: 'muted' })
</script>

<template>
  <span :class="['badge', `badge--${meta.tone}`]">{{ meta.label }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}
.badge--crust {
  background: rgba(231, 177, 76, 0.2);
  color: #9a6b12;
}
.badge--basil {
  background: rgba(75, 127, 82, 0.18);
  color: var(--color-basil);
}
.badge--tomato {
  background: rgba(200, 65, 43, 0.15);
  color: var(--color-tomato);
}
.badge--muted {
  background: rgba(122, 106, 95, 0.15);
  color: var(--color-ink-soft);
}
</style>
