export const defaultOrderForm = {
  customerId: '',
  deliveryAddress: '',
  phoneNumber: '',
}

export const orderFieldText = {
  customerLabel: 'ID клиента',
  customerPlaceholder: '42',
  addressLabel: 'Адрес доставки',
  addressPlaceholder: 'ул. Пушкина, д. 10, кв. 5',
  phoneLabel: 'Телефон',
  phonePlaceholder: '+79000000000',
  submit: 'Оформить заказ',
}

export const orderErrorText = {
  emptyCart: 'Добавьте в заказ хотя бы одну пиццу',
  emptyCustomer: 'Укажите ID клиента',
  emptyAddress: 'Укажите адрес доставки',
  emptyPhone: 'Укажите телефон',
}

export const orderToastText = {
  created: 'Заказ оформлен',
  cancelled: 'Заказ отменён',
}
