<script setup>
import { inject } from 'vue'
import MenuItemCard from './MenuItemCard.vue'
import { toastText } from '@/constants/menuFormConstants.js'

const menu = inject('menu')
const showToast = inject('showToast')

async function onArchive(item) {
  await menu.archive(item)
  showToast?.(toastText.archived, 'info')
}

async function onDelete(item) {
  await menu.remove(item)
  showToast?.(toastText.deleted, 'info')
}
</script>

<template>
  <section class="menu-section">
    <h2 class="section-title">Меню</h2>

    <p v-if="menu.loading.value" class="empty-hint">Загрузка меню…</p>
    <p v-else-if="menu.error.value" class="menu-section__error">
      {{ menu.error.value }}
    </p>
    <p v-else-if="!menu.activeItems.value.length" class="empty-hint">
      Активных позиций пока нет. Создайте первую через форму справа.
    </p>

    <TransitionGroup v-else name="list" tag="div" class="menu-section__grid">
      <MenuItemCard
        v-for="item in menu.activeItems.value"
        :key="item.id"
        :item="item"
        @archive="onArchive"
        @delete="onDelete"
      />
    </TransitionGroup>
  </section>
</template>

<style scoped>
.menu-section__grid {
  display: grid;
  gap: 1rem;
}

.menu-section__error {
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
</style>
