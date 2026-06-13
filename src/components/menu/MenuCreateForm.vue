<script setup>
import { ref, inject } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { validateMenuForm } from '@/util/validateMenuForm.js'
import { defaultFormState, fieldText, toastText } from '@/constants/menuFormConstants.js'

const menu = inject('menu')
const showToast = inject('showToast')

const form = ref({ ...defaultFormState })
const formError = ref('')

async function onSubmit() {
  const { valid, error } = validateMenuForm(form.value)
  if (!valid) {
    formError.value = error
    return
  }
  formError.value = ''

  try {
    await menu.create({
      name: form.value.name.trim(),
      description: form.value.description.trim(),
      price: Number(form.value.price),
    })
    form.value = { ...defaultFormState }
    showToast?.(toastText.created, 'success')
  } catch (e) {
    formError.value = e.message
    showToast?.(e.message, 'error')
  }
}
</script>

<template>
  <BaseCard :title="'Создать пиццу'" class="create-form">
    <form class="create-form__body" @submit.prevent="onSubmit">
      <BaseInput
        v-model="form.name"
        :label="fieldText.nameLabel"
        :placeholder="fieldText.namePlaceholder"
      />
      <BaseInput
        v-model="form.price"
        :label="fieldText.priceLabel"
        :placeholder="fieldText.pricePlaceholder"
        type="number"
      />
      <BaseInput
        v-model="form.description"
        :label="fieldText.descriptionLabel"
        :placeholder="fieldText.descriptionPlaceholder"
        multiline
      />

      <p v-if="formError" class="create-form__error">{{ formError }}</p>

      <BaseButton type="submit" variant="primary">{{ fieldText.submit }}</BaseButton>
    </form>
  </BaseCard>
</template>

<style scoped>
.create-form__body {
  display: grid;
  gap: 0.75rem;
}

.create-form__error {
  color: var(--color-danger);
  font-size: 0.85rem;
  font-weight: 500;
}
</style>
