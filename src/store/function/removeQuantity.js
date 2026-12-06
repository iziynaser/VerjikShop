
function rQuantity(state, idx) {
  const product = state.basketCart.find(
    item => item.id === idx.idx
  )

  if (!product) return

  if (product.quantity > 1) {
    product.quantity--
  } else {
    const productIndex = state.basketCart.indexOf(product)

    state.basketCart.splice(productIndex, 1)
  }

  localStorage.setItem(
    'dataBasketCart',
    JSON.stringify(state.basketCart)
  )
}

export { rQuantity }
