import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { handleAddTweet } from '../actions/tweets'

function ComposeTweet({ replyingId }) {
  const [text, setText] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const authedUser = useSelector((state) => state.authedUser)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (replyingId !== undefined) {
      dispatch(handleAddTweet(text, authedUser, replyingId)).then(() => setText(''))
    } else {
      dispatch(handleAddTweet(text, authedUser, null)).then(() => {
        setText('')
        navigate('/')
      })
    }
  }

  return (
    <div className="flex-hoz-center">
      <h3 className="text-align-center">Compose new Tweet</h3>
      <form className="tweet-new" onSubmit={handleSubmit}>
        <textarea
          className="tweet-compose"
          required
          placeholder="What's happening?"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button className="tweet-button-submit" type="submit">
          SUBMIT
        </button>
      </form>
    </div>
  )
}

export default ComposeTweet
