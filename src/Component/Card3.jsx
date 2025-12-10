import React from "react";
import {Link} from "react-router-dom";

export default function Card3 ({produit}) {

    return (
        <div className="row justify-content-around">
            <div className="col-md-6">
                <Link to={`/produit2/${produit.id}`}><img src={produit.image} className="card-img-top"
                                                          style={{height: "220px", width: "320px"}} alt="..."/></Link> <br/>
                <Link to={`/produit2/${produit.id}`} style={{textDecoration: "none", color: "black"}} className="text-center">{produit.title}</Link>

            </div>
        </div>
    )
}