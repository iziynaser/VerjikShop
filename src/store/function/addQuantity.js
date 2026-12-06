
function addQuantity(state, idx) {
  const product = state.basketCart.find(
    item => item.id === idx
  )

  if (!product) return

  product.quantity++

  localStorage.setItem(
    'dataBasketCart',
    JSON.stringify(state.basketCart)
  )
}

export { addQuantity }
