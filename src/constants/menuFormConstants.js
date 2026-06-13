export const defaultFormState = {
  name: '',
  description: '',
  price: '',
}

export const errorText = {
  emptyName: 'Введите название',
  emptyDescription: 'Введите состав',
  invalidPrice: 'Цена должна быть положительным числом',
}

export const fieldText = {
  nameLabel: 'Название',
  namePlaceholder: 'Например: Маргарита',
  priceLabel: 'Цена, ₽',
  pricePlaceholder: '645',
  descriptionLabel: 'Состав',
  descriptionPlaceholder: 'Томатный соус, моцарелла, базилик',
  submit: 'Создать',
}

export const toastText = {
  created: 'Пицца добавлена в меню',
  archived: 'Пицца отправлена в архив',
  restored: 'Пицца возвращена в меню',
  deleted: 'Пицца удалена',
  loadError: 'Не удалось загрузить меню. Проверьте, что бэкенд запущен.',
}
