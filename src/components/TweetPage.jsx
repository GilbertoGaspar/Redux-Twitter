import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import Tweet from './Tweet'
import ComposeTweet from './ComposeTweet'
import NotFound from './NotFound'

function TweetPage() {
  const { id } = useParams()
  const tweets = useSelector((state) => state.tweets)
  const tweet = tweets[id]

  const replies = useMemo(() => {
    if (!tweet) return undefined
    return tweet.replies
      .map((tweetId) => tweets[tweetId])
      .filter(Boolean)
      .sort((a, b) => b.timestamp - a.timestamp)
  }, [tweet, tweets])

  if (replies === undefined) {
    return <NotFound />
  }

  return (
    <div>
      <Tweet id={id} />
      <ComposeTweet replyingId={id} />
      <div>
        <h3 className="text-align-center">Replies</h3>
        {replies.length === 0 ? (
          <div className="text-align-center">No replies!</div>
        ) : (
          <ul>
            {replies.map((reply) => (
              <Tweet key={reply.id} id={reply.id} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default TweetPage
