import {useParams} from "react-router-dom";
import React, {useEffect, useState} from "react";
import {useStore} from "../../store.jsx";
import {data7} from "../data.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";

export default function ProduitItem2() {

    const {id}=useParams()
    const [produit, setProduit] = useState([]);
    const updateCARD = useStore((state) => state.updateCARD)
    const CARD = useStore((state) => state.CARD)
    /*function AddProduit2() {
        let existProduit = CARD.findIndex(item=>item.id===produit.id)
        if(existProduit===-1){
            updateCARD(produit)
        }

    }
    */
    function getProduit2() {
        let ITEM = data7.find(item =>item.id===id)
        setProduit(ITEM)
    }

    useEffect(() => {
        getProduit2()
    }, []);

    return (
        <>
            <TopPage />
            <Loader />
            <main className="container mt-3 mb-5">
                {
                    produit.length!==0 &&(
                        <div className="row ms-5 mt-5">
                            <div className="col-md-6">
                                <p className="display-6 text-primary">
                                    <p className="my-3 ">Nom de l'Entreprise : <span className="display-6 text-danger"> {produit.title}</span></p>
                                    <p className="my-3">Description :<span className="display-6 text-black"> {produit.description}</span></p>
                                    <p className="my-3">Slogan :<span className="display-6 text-danger"> {produit.slogan}</span></p>
                                </p>
                            </div>
                            <div className="col-md-6 my-auto">
                                <img src={`/${produit.image}`} alt="" style={{borderRadius: "10%", marginLeft: "50px", height: "525px", width: "475px"}}/>
                            </div>
                        </div>
                    )
                }
            </main>
        </>
    )
}
