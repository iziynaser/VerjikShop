
function addToCart(state, product) {
  const existingProduct = state.basketCart.find(
    item => item.id === product.id
  )

  if (!existingProduct) {
    state.basketCart.push({
      ...product,
      quantity: product.quantity || 1
    })
  } else {
    existingProduct.quantity++
  }

  localStorage.setItem(
    'dataBasketCart',
    JSON.stringify(state.basketCart)
  )
}

export { addToCart }
