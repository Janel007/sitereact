import React from 'react'
import {Link} from "react-router-dom";

export default function Infoentrees({produit}) {
    return (
        <>
            <div className="container-fluid mt-1 ">
                <Link to="/"><img src={produit.image} className="w-100" style={{filter: "brightness(75%)",
                    height: "450px"}}/></Link>
            </div>
        </>
    )
}
