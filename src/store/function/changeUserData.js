
import router from '../../router'

function changeUseData(state, user) {
  try {
    const storedUser = localStorage.getItem('userAuth')

    if (!storedUser) return

    const getUser = JSON.parse(storedUser)

    if (!getUser || !getUser.auth) return

    if (user.email) {
      getUser.email = user.email

      localStorage.setItem(
        'userAuth',
        JSON.stringify(getUser)
      )

      router.push('/')
    } else {
      alert('Please enter email...')
    }
  } catch (error) {
    console.error('Error updating user data:', error)
  }
}

export { changeUseData }
