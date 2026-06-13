<script setup>
defineProps({
  title: { type: String, default: '' },
})
</script>

<template>
  <article class="card">
    <h3 v-if="title" class="card__title">{{ title }}</h3>
    <div class="card__body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.4rem;
}
.card__title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.85rem;
  color: var(--color-ink);
}
.card__body {
  color: var(--color-ink);
}
</style>
