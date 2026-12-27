import { describe, it, expect } from 'vitest'
import tweetsReducer from './reducers/tweets'
import { ADD_TWEET, RECEIVE_TWEETS, TOGGLE_LIKE_TWEET } from './actions/tweets'

describe('tweets reducer', () => {
  it('receives tweets and toggles likes immutably', () => {
    const initial = tweetsReducer(undefined, {
      type: RECEIVE_TWEETS,
      tweets: {
        t1: { id: 't1', text: 'hello', likes: [], replies: [], timestamp: 1 },
      },
    })
    expect(initial.t1.text).toBe('hello')

    const liked = tweetsReducer(initial, {
      type: TOGGLE_LIKE_TWEET,
      tweetKey: 't1',
      authedUser: 'tylermcginnis',
      hasLiked: false,
    })
    expect(liked.t1.likes).toEqual(['tylermcginnis'])
    expect(initial.t1.likes).toEqual([])
  })

  it('adds a reply tweet without mutating previous state', () => {
    const initial = {
      t1: { id: 't1', text: 'parent', likes: [], replies: [], timestamp: 1 },
    }
    const next = tweetsReducer(initial, {
      type: ADD_TWEET,
      tweet: { id: 't2', text: 'reply', likes: [], replies: [], replyingTo: 't1', timestamp: 2 },
    })
    expect(next.t2.text).toBe('reply')
    expect(next.t1.replies).toEqual(['t2'])
    expect(initial.t1.replies).toEqual([])
    expect(initial.t2).toBeUndefined()
  })
})
