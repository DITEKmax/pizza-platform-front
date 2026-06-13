<script setup>
import { ref, computed, inject } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { validateOrderForm } from '@/util/validateOrderForm.js'
import { defaultOrderForm, orderFieldText, orderToastText } from '@/constants/orderFormConstants.js'

const menu = inject('menu')
const orders = inject('orders')
const showToast = inject('showToast')

const form = ref({ ...defaultOrderForm })
const cart = ref([]) // [{ pizzaId, name, price, quantity }]
const formError = ref('')

const availablePizzas = computed(() => menu.activeItems.value)

const cartTotal = computed(() => cart.value.reduce((sum, i) => sum + i.price * i.quantity, 0))

function formatPrice(value) {
  return Number(value).toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  })
}

function addToCart(pizza) {
  const existing = cart.value.find((i) => i.pizzaId === pizza.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.value.push({
      pizzaId: pizza.id,
      name: pizza.name,
      price: Number(pizza.price),
      quantity: 1,
    })
  }
}

function changeQty(pizzaId, delta) {
  const item = cart.value.find((i) => i.pizzaId === pizzaId)
  if (!item) return
  item.quantity += delta
  if (item.quantity <= 0) {
    cart.value = cart.value.filter((i) => i.pizzaId !== pizzaId)
  }
}

async function onSubmit() {
  const { valid, error } = validateOrderForm(form.value, cart.value)
  if (!valid) {
    formError.value = error
    return
  }
  formError.value = ''

  try {
    await orders.create({
      customerId: Number(form.value.customerId),
      deliveryAddress: form.value.deliveryAddress.trim(),
      phoneNumber: form.value.phoneNumber.trim(),
      items: cart.value.map((i) => ({ pizzaId: i.pizzaId, quantity: i.quantity })),
    })
    form.value = { ...defaultOrderForm }
    cart.value = []
    showToast?.(orderToastText.created, 'success')
  } catch (e) {
    formError.value = e.message
    showToast?.(e.message, 'error')
  }
}
</script>

<template>
  <BaseCard title="Новый заказ" class="order-form">
    <!-- выбор пицц -->
    <p class="order-form__hint">Выберите пиццы из меню:</p>
    <div class="order-form__menu">
      <button
        v-for="pizza in availablePizzas"
        :key="pizza.id"
        type="button"
        class="pick"
        @click="addToCart(pizza)"
      >
        <span class="pick__name">{{ pizza.name }}</span>
        <span class="pick__price">{{ formatPrice(pizza.price) }}</span>
      </button>
      <p v-if="!availablePizzas.length" class="empty-hint">
        Нет доступных пицц. Сначала добавьте их в меню.
      </p>
    </div>

    <!-- корзина -->
    <div v-if="cart.length" class="cart">
      <div v-for="item in cart" :key="item.pizzaId" class="cart__row">
        <span class="cart__name">{{ item.name }}</span>
        <span class="cart__qty">
          <button type="button" @click="changeQty(item.pizzaId, -1)">−</button>
          <span>{{ item.quantity }}</span>
          <button type="button" @click="changeQty(item.pizzaId, 1)">+</button>
        </span>
        <span class="cart__sum">{{ formatPrice(item.price * item.quantity) }}</span>
      </div>
      <div class="cart__total">
        <span>Итого</span><strong>{{ formatPrice(cartTotal) }}</strong>
      </div>
    </div>

    <!-- контактные поля -->
    <div class="order-form__fields">
      <BaseInput
        v-model="form.customerId"
        :label="orderFieldText.customerLabel"
        :placeholder="orderFieldText.customerPlaceholder"
        type="number"
      />
      <BaseInput
        v-model="form.deliveryAddress"
        :label="orderFieldText.addressLabel"
        :placeholder="orderFieldText.addressPlaceholder"
      />
      <BaseInput
        v-model="form.phoneNumber"
        :label="orderFieldText.phoneLabel"
        :placeholder="orderFieldText.phonePlaceholder"
      />
    </div>

    <p v-if="formError" class="order-form__error">{{ formError }}</p>

    <BaseButton variant="primary" class="order-form__submit" @click="onSubmit">
      {{ orderFieldText.submit }}
    </BaseButton>
  </BaseCard>
</template>

<style scoped>
.order-form__hint {
  font-size: 0.85rem;
  color: var(--color-ink-soft);
  margin-bottom: 0.5rem;
}
.order-form__menu {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}
.pick {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.1rem;
  padding: 0.4rem 0.7rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  background: var(--color-cream);
  cursor: pointer;
  font-family: var(--font-body);
  transition:
    border-color 0.15s,
    background 0.15s;
}
.pick:hover {
  border-color: var(--color-tomato);
  background: #fff;
}
.pick__name {
  font-size: 0.85rem;
  font-weight: 500;
}
.pick__price {
  font-size: 0.75rem;
  color: var(--color-ink-soft);
}

.cart {
  border: 1px dashed var(--color-line);
  border-radius: var(--radius-sm);
  padding: 0.7rem 0.85rem;
  margin-bottom: 1rem;
}
.cart__row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 0.6rem;
  padding: 0.25rem 0;
  font-size: 0.9rem;
}
.cart__qty {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}
.cart__qty button {
  width: 1.5rem;
  height: 1.5rem;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
}
.cart__qty button:hover {
  border-color: var(--color-tomato);
}
.cart__sum {
  font-variant-numeric: tabular-nums;
}
.cart__total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-line);
}
.cart__total strong {
  font-family: var(--font-display);
  font-size: 1.1rem;
}

.order-form__fields {
  display: grid;
  gap: 0.7rem;
  margin-bottom: 0.8rem;
}
.order-form__error {
  color: var(--color-danger);
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.6rem;
}
.order-form__submit {
  width: 100%;
}
</style>
