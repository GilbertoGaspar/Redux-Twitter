import { RECEIVE_TWEETS, TOGGLE_LIKE_TWEET, ADD_TWEET } from '../actions/tweets'

export default function tweets(state = {}, action) {
  switch (action.type) {
    case RECEIVE_TWEETS:
      return {
        ...state,
        ...action.tweets,
      }
    case TOGGLE_LIKE_TWEET:
      return {
        ...state,
        [action.tweetKey]: {
          ...state[action.tweetKey],
          likes: action.hasLiked
            ? state[action.tweetKey].likes.filter((name) => name !== action.authedUser)
            : state[action.tweetKey].likes.concat([action.authedUser]),
        },
      }
    case ADD_TWEET: {
      const { tweet } = action
      let replyingToUpdate = {}
      if (tweet.replyingTo !== null && state[tweet.replyingTo]) {
        replyingToUpdate = {
          [tweet.replyingTo]: {
            ...state[tweet.replyingTo],
            replies: state[tweet.replyingTo].replies.concat([tweet.id]),
          },
        }
      }
      return {
        ...state,
        [tweet.id]: tweet,
        ...replyingToUpdate,
      }
    }
    default:
      return state
  }
}
