import React from 'react'
import {Link} from "react-router-dom";

export default function ErrorPage() {
    return (
        <div id="error-page" style={{display : "flex", justifyContent: "center", margin: "19%"}}>
            <div>
                <h1 className="text-center fs-1">Page Introuvable ...</h1>
                <p>Désolé, nous ne trouvons pas cette page. Veuillez cliquer <Link to="/">ICI</Link> pour revenir à l'accueil.</p>
            </div>
        </div>
    )
}
