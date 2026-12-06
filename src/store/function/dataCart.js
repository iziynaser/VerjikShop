
function dataCart(state) {
  try {
    const savedCart = localStorage.getItem('dataBasketCart')

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart)

      state.basketCart = Array.isArray(parsedCart)
        ? parsedCart
        : []
    }
  } catch (error) {
    console.error('Error loading basket cart:', error)
    state.basketCart = []
  }
}

export { dataCart }
