import React from "react";
import {Link} from "react-router-dom";

export default function Card4a ({produit}) {

    return (
        <>
            <div className="card text-center mt-3" style={{height: "330px", width: "320px"}}>
                <div>
                    <Link to={`/produit3/${produit.id}`}>
                        <img src={produit.image} alt="..." style={{height: "220px", width: "320px"}} className="card-img"/>
                    </Link>
                </div>
                <div className="card-img">
                    <h5 className="card-title py-3">Recette : {produit.title}</h5>
                    <p className="card-text">Niveau : {produit.difficulty}</p>
                </div>

            </div>

        </>
    )
}