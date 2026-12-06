
function checkAuth(to, from, next) {
  try {
    const userAuth = localStorage.getItem('userAuth')

    if (!userAuth) {
      return next('/')
    }

    const auth = JSON.parse(userAuth)

    if (auth && auth.auth === true) {
      return next()
    }

    return next('/')
  } catch (error) {
    console.error('Authentication error:', error)
    return next('/')
  }
}

export { checkAuth }
