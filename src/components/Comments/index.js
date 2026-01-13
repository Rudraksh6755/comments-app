
// Write your code here
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {formatDistanceToNow} from 'date-fns'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentsList: [],
  }

  onChangeNameInput = event => {
    this.setState({nameInput: event.target.value})
  }

  onChangeCommentInput = event => {
    this.setState({commentInput: event.target.value})
  }

  addComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    if (nameInput !== '' && commentInput !== '') {
      const randomIndex = Math.floor(
        Math.random() * initialContainerBackgroundClassNames.length,
      )

      const newComment = {
        id: uuidv4(),
        name: nameInput,
        comment: commentInput,
        isLiked: false,
        time: formatDistanceToNow(new Date()),
        initialClassName:
          initialContainerBackgroundClassNames[randomIndex],
      }

      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        nameInput: '',
        commentInput: '',
      }))
    }
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(each =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each,
      ),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state

    return (
      <div className="app-container">
        <div className="comments-container">
          {/* Test Case 2 */}
          <h1>Comments</h1>

          <div className="comments-inputs-container">
            {/* Test Case 4 */}
            <form onSubmit={this.addComment}>
              {/* Test Case 3 */}
              <p>Say Something about 4.0 Technologies</p>

              {/* Test Case 5 */}
              <input
                type="text"
                placeholder="Your Name"
                value={nameInput}
                onChange={this.onChangeNameInput}
              />

              {/* Test Case 6 */}
              <textarea
                placeholder="Your Comment"
                value={commentInput}
                onChange={this.onChangeCommentInput}
              />

              {/* Test Case 7 */}
              <button type="submit">Add Comment</button>
            </form>

            {/* Test Case 8 */}
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
            />
          </div>

          {/* Test Case 9 */}
          <p>{commentsList.length}</p>

          {/* Test Case 14 */}
          <ul>
            {commentsList.map(eachComment => (
              <CommentItem
                key={eachComment.id} // Test Case 1
                commentDetails={eachComment}
                toggleLike={this.toggleLike}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
