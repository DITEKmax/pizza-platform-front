<script setup>
import MenuSection from '@/components/menu/MenuSection.vue'
import MenuCreateForm from '@/components/menu/MenuCreateForm.vue'
import ArchiveList from '@/components/menu/ArchiveList.vue'
</script>

<template>
  <div class="menu-layout">
    <MenuSection class="menu-layout__main" />
    <aside class="menu-layout__side">
      <MenuCreateForm />
      <ArchiveList />
    </aside>
  </div>
</template>

<style scoped>
.menu-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  align-items: start;
}
.menu-layout__side {
  display: grid;
  gap: 1.5rem;
}

@media (max-width: 900px) {
  .menu-layout {
    grid-template-columns: 1fr;
  }
}
</style>
