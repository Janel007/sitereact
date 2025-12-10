import React, {useState} from 'react'
import CommentList from "../CommentList.jsx";
import CommentForm from "../CommentForm.jsx";


export default function Commentaire() {

    /*
    const [comment, setComment] = useState('');
    const [commentsList, setCommentsList] = useState([]);

    const handleCommentChange = (event) => {
        setComment(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (comment.trim() !== '') {
            // Ajouter le commentaire à la liste des commentaires
            setCommentsList([...commentsList, comment]);

            // Réinitialiser le champ de saisie du commentaire
            setComment('');
        }
    };
    */

    const [comments, setComments] = useState([]);

    // Fonction pour ajouter un commentaire
    const addComment = (name, content) => {
        const newComment = {
            id: Date.now(),
            name,
            content
        };
        setComments([...comments, newComment]);
    };

    // Fonction pour supprimer un commentaire
    const deleteComment = (id) => {
        setComments(comments.filter(comment => comment.id !== id));
    };


    return (
        <>
            {/*
            <h3 className="ps-5 bg-dark-subtle" style={{height: "40px"}}>Laissez un Commentaire</h3>

            <form onSubmit={handleSubmit}>
                <label htmlFor="comment">Ajouter un commentaire :</label>
                <textarea
                    id="comment"
                    rows="3"
                    cols="40"
                    value={comment}
                    onChange={handleCommentChange}
                ></textarea>
                <br />
                <button type="submit">Enregistrer</button>
            </form>

            <h2>Commentaires :</h2>
            <ul>
                {commentsList.map((comment, index) => (
                    <li key={index}>{comment}</li>
                ))}
            </ul>
            */}

            <div className="container">
                <div className="row">
                    <h2 className="mb-4 bg-dark-subtle" style={{height: "44px"}}>Laisser un Commentaire</h2>
                    <CommentList comments={comments} onDelete={deleteComment} />
                    <CommentForm addComment={addComment} />
                </div>
            </div>
        </>
    )
}
