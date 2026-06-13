<script setup>
defineProps({
  label: { type: String, default: '' },
  options: { type: Array, default: () => [] },
})

const model = defineModel({ type: [String, Number, null], default: '' })
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">{{ label }}</span>
    <select v-model="model" class="field__control">
      <option v-for="opt in options" :key="String(opt.value)" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
.field__label {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--color-ink-soft);
}
.field__control {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 0.95rem;
  background: var(--color-cream);
  color: var(--color-ink);
  cursor: pointer;
}
.field__control:focus {
  outline: 2px solid var(--color-tomato);
  outline-offset: 1px;
}
</style>
