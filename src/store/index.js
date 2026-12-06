
import { createStore } from 'vuex'

import state from './State/state'
import mutations from './Mutations/mutations'
import actions from './Actions/actions'

const store = createStore({
  state,
  mutations,
  actions,

  modules: {}
})

export default store
