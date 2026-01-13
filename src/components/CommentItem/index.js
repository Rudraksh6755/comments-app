import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLike, deleteComment} = props
  const {id, name, comment, isLiked, time, initialClassName} = commentDetails

  const onClickLike = () => {
    toggleLike(id)
  }

  const onClickDelete = () => {
    deleteComment(id)
  }

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  return (
    <li>
      <div className="comment-container">
        <div className={`initial ${initialClassName}`}>
          {name[0].toUpperCase()}
        </div>

        <div>
          {/* Test Case 16 */}
          <p>{name}</p>

          {/* Test Case 18 */}
          <p>{time} ago</p>

          {/* Test Case 17 */}
          <p>{comment}</p>

          <div className="buttons-container">
            {/* Test Case 19, 20 */}
            <button type="button" onClick={onClickLike}>
              <img src={likeImgUrl} alt="like" />
              Like
            </button>

            {/* Test Case 21, 22 */}
            <button
              type="button"
              onClick={onClickDelete}
              data-testid="delete"
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
                alt="delete"
              />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}

export default CommentItem
