<script setup>
import { inject } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { toastText } from '@/constants/menuFormConstants.js'

const menu = inject('menu')
const showToast = inject('showToast')

async function onRestore(id) {
  await menu.restore(id)
  showToast?.(toastText.restored, 'success')
}

async function onDelete(item) {
  await menu.remove(item)
  showToast?.(toastText.deleted, 'info')
}
</script>

<template>
  <BaseCard :title="'Архив'" class="archive">
    <p v-if="!menu.archivedItems.value.length" class="archive__empty">Архив пуст.</p>

    <ul v-else class="archive__list">
      <li v-for="item in menu.archivedItems.value" :key="item.id" class="archive__item">
        <span class="archive__name">{{ item.name }}</span>
        <span class="archive__actions">
          <button class="archive__link" @click="onRestore(item.id)">вернуть</button>
          <button class="archive__link archive__link--danger" @click="onDelete(item)">
            удалить
          </button>
        </span>
      </li>
    </ul>
  </BaseCard>
</template>

<style scoped>
.archive__empty {
  color: var(--color-text-muted);
  font-style: italic;
}

.archive__list {
  margin: 0;
  padding-left: 1.2rem;
}

.archive__item {
  margin: 0.4rem 0;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  align-items: baseline;
}

.archive__name {
  font-weight: 600;
}

.archive__actions {
  display: flex;
  gap: 0.6rem;
  flex-shrink: 0;
}

.archive__link {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  font-size: 0.85rem;
  color: var(--color-primary);
  cursor: pointer;
  text-decoration: underline;
}

.archive__link--danger {
  color: var(--color-danger);
}
</style>
