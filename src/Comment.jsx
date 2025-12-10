import React from 'react'

export default function Comment({ id, name, content, onDelete }) {
    return (
        <div className="comment">
            <h5>{name} :</h5>
            <p>{content}</p>
            <button className="btn btn-outline-danger mb-4" onClick={() => onDelete(id)}>Supprimer</button>
        </div>
    )
}
