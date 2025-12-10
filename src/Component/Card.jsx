import React from 'react'
import {Link} from "react-router-dom";
import {useStore} from "../../store.jsx";
import {FaShoppingCart} from "react-icons/fa";

export default function Card({produit}) {

    const updateCARD = useStore((state) => state.updateCARD)
    const CARD = useStore((state) => state.CARD)
    function addProduit() {
        let existProduit = CARD.findIndex(item=>item.id===produit.id)
        if(existProduit===-1){
            updateCARD(produit)
        }

    }

    return (
        <div className="card" style={{width: "230px"}}>
            <img src={produit.image} className="card-img-top" style={{height: "200px"}} alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{produit.title}</h5>
                <p className="card-text">
                    Prix : {produit.price} FCFA
                </p>
                <div className="d-flex justify-content-between">
                    <Link to={`/produit/${produit.id}`} className="btn btn-primary">Voir Plus</Link>

                    <button className="btn btn-success ms-auto" onClick={addProduit}>
                        <FaShoppingCart />
                    </button>
                </div>
            </div>
        </div>
    )
}


