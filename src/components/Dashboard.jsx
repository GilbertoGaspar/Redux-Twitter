import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import Tweet from './Tweet'

function Dashboard() {
  const tweets = useSelector((state) => state.tweets)
  const tweetIds = useMemo(
    () => Object.keys(tweets).sort((a, b) => tweets[b].timestamp - tweets[a].timestamp),
    [tweets]
  )

  return (
    <div>
      <h3 className="text-align-center">Your Timeline</h3>
      <ul>
        {tweetIds.map((id) => (
          <Tweet key={id} id={id} />
        ))}
      </ul>
    </div>
  )
}

export default Dashboard
