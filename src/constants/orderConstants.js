export const ORDER_STATUS = {
  CREATED: { label: 'Создан', tone: 'crust' },
  COOKING: { label: 'Готовится', tone: 'crust' },
  READY: { label: 'Готов', tone: 'basil' },
  DELIVERING: { label: 'В доставке', tone: 'basil' },
  DELIVERED: { label: 'Доставлен', tone: 'muted' },
  CANCELLED: { label: 'Отменён', tone: 'tomato' },
}

export const STATUS_FILTER_OPTIONS = [
  { value: '', label: 'Все статусы' },
  ...Object.entries(ORDER_STATUS).map(([value, meta]) => ({
    value,
    label: meta.label,
  })),
]
