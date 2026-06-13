<script setup>
defineProps({
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  multiline: { type: Boolean, default: false },
  rows: { type: Number, default: 4 },
})

const model = defineModel({ type: [String, Number], default: '' })
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">{{ label }}</span>
    <textarea
      v-if="multiline"
      v-model="model"
      class="field__control"
      :rows="rows"
      :placeholder="placeholder"
    ></textarea>
    <input v-else v-model="model" class="field__control" :type="type" :placeholder="placeholder" />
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
  resize: vertical;
}
.field__control:focus {
  outline: 2px solid var(--color-tomato);
  outline-offset: 1px;
  background: #fff;
}
</style>
