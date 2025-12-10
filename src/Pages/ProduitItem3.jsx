import {useParams} from "react-router-dom";
import React, {useEffect, useState} from "react";
import {useStore} from "../../store.jsx";
import {data26} from "../data.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import Commentaire from "./Commentaire.jsx";

export default function ProduitItem3() {

    const {id}=useParams()
    const [produit, setProduit] = useState([]);
    const updateCARD = useStore((state) => state.updateCARD)
    const CARD = useStore((state) => state.CARD)
    function AddProduit2() {
        let existProduit = CARD.findIndex(item=>item.id===produit.id)
        if(existProduit===-1){
            updateCARD(produit)
        }

    }
    function getProduit() {
        let ITEM = data26.find(item =>item.id===id)
        setProduit(ITEM)
    }

    useEffect(() => {
        getProduit()
    }, []);

    return (
        <>
            <TopPage />
            <Loader />
            <main className="container mt-3 mb-5">
                {
                    produit.length!==0 &&(
                        <main>
                            <div>
                                <div className="row ms-5 mt-5">
                                    <div className="col-md-6">
                                        <div className="display-6 text-primary">
                                            <p className="my-3 ">Nom de la recette : <span className="display-6 text-danger"> {produit.title}</span></p>
                                            <p className="my-3">Catégorie :<span className="display-6 text-danger"> {produit.category}</span></p>
                                            <p className="my-3">Description :<span className="display-6 text-black"> {produit.description}</span></p>
                                            <p className="my-3">Prix :<span className="display-6 text-danger"> {produit.price}</span></p>
                                        </div>
                                        <button className="btn btn-success mt-3" onClick={AddProduit2}>Ajouter à la Carte</button>
                                    </div>
                                    <div className="col-md-6 my-auto">
                                        <img src={`/${produit.image}`} alt="" style={{borderRadius: "10%", marginLeft: "50px", height: "525px", width: "475px"}}/>
                                    </div>
                                </div>
                                <div>
                                    <div className="row mt-5">
                                        <div className="col-lg-6 col-md-12">
                                            <h2 className="mb-2 bg-dark-subtle text-center" style={{height: "44px"}}>Ingredients</h2>
                                        <p>
                                            <ul >
                                                <li>150 g de tofu ferme</li>
                                                <li>300 g de courgette</li>
                                                <li>100 g de farine T55</li>
                                                <li>10 g de levure chimique</li>
                                                <li>1 càc de thym ou d’origan</li>
                                                <li>1 càc de paprika fumé</li>
                                                <li>½ càc de poivre</li>
                                                <li>½ càc de sel</li>
                                            </ul>
                                        </p>
                                    </div>
                                    <div className="col-lg-6 col-md-12">
                                        <h2 className="mb-2 bg-dark-subtle text-center" style={{height: "44px"}}> Preparation et cuisson </h2>
                                        <p>  À l’aide d’une râpe à petits ou moyens trous, râper le tofu ferme et la courgette. <br/>

                                            Mélanger tous les ingrédients dans un saladier. <br/>

                                            Dans une poêle huilée, déposer 1 càs de la préparation par galette, bien étaler afin de former un disque fin. <br/>

                                            Faire cuire quelques minutes à couvert puis retourner les galettes. Répéter l’opération jusqu’à épuisement de la préparation. <br/>

                                            Servir froid ou chaud.
                                        </p>
                                    </div>
                                </div>
                                <div className="row">
                                    <h2 className="mb-2 bg-dark-subtle" style={{height: "44px"}}>Apport nutritionnelle</h2>
                                    <p>
                                        Calories : 399 kcal (20%) <br/>
                                        Glucides : 49 g (16%)  <br/>
                                        Protéines : 12 g (24%) <br/>
                                        Lipides : 19 g (29%) <br/>
                                        Lipides saturés : 2 g (10%) <br/>
                                        Graisses polyinsaturées : 4 g <br/>
                                        Graisses monoinsaturées : 12 g <br/>
                                        Sodium : 547 mg (23%) <br/>
                                        Potassium : 631 mg (18%) <br/>
                                        Fibre : 9 g (36%) <br/>
                                        Sucre : 4 g (4%) <br/>
                                        Vitamine A : 955 IU (19%) <br/>
                                        Vitamine C : 46 mg (56%) <br/>
                                        Calcium : 78 mg (8%) <br/>
                                        Fer : 4 mg (22%) <br/>
                                        NB: Les informations nutritionnelles sont données pour 1 personne, sur la base d’un apport de 2000 kcal par jour.
                                    </p>
                                </div>
                                </div>
                            </div>
                        </main>
                    )
                }
            </main>

            <Commentaire />

        </>
    )
}
