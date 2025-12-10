import React from "react";
import {Link} from "react-router-dom";

export default function Card2a ({produit}) {

    return (
        <div className="row justify-content-around">
            <div className="col-md-6">
                <Link to="/Detailsrecette"><img src={produit.image} className="card-img-top"
                                                       style={{height: "220px", width: "320px"}} alt="..." /></Link> <br/>
                <Link to="/Detailsrecette" style={{textDecoration: "none", color: "black"}} className="text-center fs-5">{produit.description}</Link>

            </div>
        </div>
    )
}