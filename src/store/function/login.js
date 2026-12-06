
import router from '../../router'
import sha from 'sha.js'

function login(state, user) {
  try {
    const storedUser = localStorage.getItem('userAuth')

    if (!storedUser) return

    const getUser = JSON.parse(storedUser)

    if (
      getUser &&
      getUser.email === user.email &&
      getUser.token ===
        sha('sha256').update(user.pass).digest('hex')
    ) {
      getUser.auth = true

      localStorage.setItem(
        'userAuth',
        JSON.stringify(getUser)
      )

      router.push('/')
    }
  } catch (error) {
    console.error('Login error:', error)
  }
}

export { login }
