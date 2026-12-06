
import router from '../../router'
import sha from 'sha.js'

function signUp(state, user) {
  try {
    const userData = {
      auth: false,
      name: user.name,
      email: user.email,
      token: sha('sha256')
        .update(user.pass)
        .digest('hex')
    }

    localStorage.setItem(
      'userAuth',
      JSON.stringify(userData)
    )

    router.push('/login')
  } catch (error) {
    console.error('Signup error:', error)
  }
}

export { signUp }
