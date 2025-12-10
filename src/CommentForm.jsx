import React, {useState} from 'react'

export default function CommentForm({ addComment }) {

    const [name, setName] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !content) return;
        addComment(name, content);
        setName('');
        setContent('');
    }

    return (
        <form onSubmit={handleSubmit} className="comment-form">
            <input
                type="text"
                placeholder="Votre Nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control w-25"
            /> <br/>
            <textarea
                placeholder="Votre commentaire"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="form-control w-25"
            ></textarea> <br/>
            <button type="submit" className="btn btn-success mb-4">Ajouter un Commentaire</button>
        </form>
    )
}
