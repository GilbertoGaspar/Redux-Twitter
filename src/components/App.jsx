import { useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { handleInitialData } from '../actions/shared'
import Dashboard from './Dashboard'
import ComposeTweet from './ComposeTweet'
import TweetPage from './TweetPage'
import LoadingBar from './LoadingBar'
import NavBar from './NavBar'
import NotFound from './NotFound'

function App() {
  const dispatch = useDispatch()
  const loading = useSelector((state) => state.authedUser === null)

  useEffect(() => {
    dispatch(handleInitialData())
  }, [dispatch])

  return (
    <Router>
      <LoadingBar />
      {loading ? null : (
        <div className="container">
          <NavBar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<ComposeTweet />} />
            <Route path="/tweet/:id" element={<TweetPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      )}
    </Router>
  )
}

export default App
