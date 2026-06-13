<script setup>
defineProps({
  toasts: { type: Array, default: () => [] },
})

defineEmits(['dismiss'])
</script>

<template>
  <TransitionGroup name="toast" tag="div" class="toasts">
    <button
      v-for="toast in toasts"
      :key="toast.id"
      :class="['toast', `toast--${toast.type}`]"
      @click="$emit('dismiss', toast.id)"
    >
      <span v-if="toast.title" class="toast__title">{{ toast.title }}</span>
      <span class="toast__msg">{{ toast.message }}</span>
    </button>
  </TransitionGroup>
</template>

<style scoped>
.toasts {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: 100;
  max-width: 340px;
}
.toast {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.7rem 0.95rem;
  border-radius: var(--radius-sm);
  border: none;
  border-left: 4px solid;
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  font-family: var(--font-body);
}
.toast__title {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--color-ink);
}
.toast__msg {
  font-size: 0.85rem;
  color: var(--color-ink-soft);
}

.toast--success {
  border-left-color: var(--color-basil);
}
.toast--info {
  border-left-color: var(--color-crust);
}
.toast--warning {
  border-left-color: #d98324;
}
.toast--error {
  border-left-color: var(--color-danger);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(24px);
}
</style>
