import { combineReducers } from '@reduxjs/toolkit'
import tweets from './tweets'
import users from './users'
import authedUser from './authedUser'
import loadingBar from './loading'

export default combineReducers({
  tweets,
  users,
  authedUser,
  loadingBar,
})
