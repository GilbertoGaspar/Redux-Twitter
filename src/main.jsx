import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import './index.css'
import App from './components/App'
import rootReducer from './reducers'
import logger from './middleware/logger'

export function createAppStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      import.meta.env.DEV ? getDefaultMiddleware().concat(logger) : getDefaultMiddleware(),
  })
}

const store = createAppStore()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
