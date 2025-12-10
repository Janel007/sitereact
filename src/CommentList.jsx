import React from 'react'
import Comment from "./Comment.jsx";

export default function CommentList({ comments, onDelete }) {
    return (
        <div className="comment-list">
            {comments.map(comment => (
                <Comment key={comment.id} {...comment} onDelete={onDelete} />
            ))}
        </div>
    )
}
