import React, {useEffect, useState} from 'react'
import {data3, data4, data5, data6} from "../data.jsx";
import TopPage from "../Component/TopPage.jsx";
import Card2a from "../Component/Card2a.jsx";
import Card2b from "../Component/Card2b.jsx";
import Card2c from "../Component/Card2c.jsx";
import Card2d from "../Component/Card2d.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Commentaire from "./Commentaire.jsx";

export default function Recettes() {

    const [category, setCategory] = useState('');
    const [produits, setProduits] = useState([]);
    const [produits1, setProduits1] = useState([]);
    const [produits2, setProduits2] = useState([]);
    const [produits3, setProduits3] = useState([]);

    function getProduitByCategory() {
        let proByCat = data3.filter(item=>item.image.includes(category))
        setProduits(proByCat)
    }

    useEffect(() => {
        getProduitByCategory()
        let proByCat1 = data4.filter(item1=>item1.image.includes(category))
        setProduits1(proByCat1)
        let proByCat2 = data5.filter(item2=>item2.image.includes(category))
        setProduits2(proByCat2)
        let proByCat3 = data6.filter(item3=>item3.image.includes(category))
        setProduits3(proByCat3)
    }, [category]);

    const upup = () => {
        window.scrollTo(0, 0);
    };

        useEffect(() => {
            const pistache = document.getElementById("pistache");
            if (pistache) {
                pistache.scrollIntoView({behavior: "smooth"});
            }
        }, []);

    return (
        <>
        <TopPage />
            <Loader />
            <div className="container">
                <p className="fs-1 fw-bold shadow mt-5 p-2 text-center bg-dark-subtle"
                   style={{textDecoration: "underline"}}> Découvrez nos différentes récettes Végan</p>
                <p className="text-center display-6"> Que vous soyez cuisinier(e) amateur, gourmet en devenir, ou futur(e),
                    les récettes Greenfood à table ont été pensées pour vous, quelque soit votre niveau.
                    De l’apéro le plus facile, au dessert le plus savoureux, qui vous fera passer pour le prochain grand
                    chef cuisinier, découvrez ici toutes les recettes des magazines GreenFood à table qui vont éblouir vos
                    papilles et votre tablée. Bon appétit ! :)</p>
            </div>

                <div>
                    <div className="container" style={{marginRight: "100px", marginBottom: "85px"}}>
                        <p className="text-success display-6 fw-semibold">Nos Entrées</p>
                        <div className="row row-gap-4 justify-content-around">
                            {
                                produits.map((item,index)=>{
                                    return(
                                        <div className="col-md-6 col-lg-4 beauty2" key={index}>
                                            <Card2a
                                                produit={item}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className="container" style={{marginRight: "100px", marginBottom: "85px"}}>
                        <p className="text-success display-6 fw-semibold">Nos Plats</p>
                        <div className="row row-gap-4 justify-content-around">
                            {
                                produits1.map((item1,index1)=>{
                                    return(
                                        <div className="col-md-6 col-lg-4 beauty2" key={index1}>
                                            <Card2b
                                                produit={item1}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className="container" style={{marginRight: "100px", marginBottom: "85px"}}>
                        <p className="text-success display-6 fw-semibold">Nos Desserts</p>
                        <div className="row row-gap-4 justify-content-around">
                            {
                                produits2.map((item2,index2)=>{
                                    return(
                                        <div className="col-md-6 col-lg-4 beauty2" key={index2}>
                                            <Card2c
                                                produit={item2}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div id="pistache" className="container" style={{marginRight: "100px", marginBottom: "65px"}}>
                        <p className="text-success display-6 fw-semibold">Nos Cocktails</p>
                        <div className="row row-gap-4 justify-content-around">
                            {
                                produits3.map((item3,index3)=>{
                                    return(
                                        <div className="col-md-6 col-lg-4 beauty2" key={index3}>
                                            <Card2d
                                                produit={item3}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            <Commentaire/>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
