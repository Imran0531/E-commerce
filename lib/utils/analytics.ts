export const computeInventoryValue = (items: { price: number; currentStock: number }[]) =>
  items.reduce((acc, i) => acc + i.price * i.currentStock, 0);