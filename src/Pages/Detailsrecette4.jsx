 import React, {useEffect, useState} from 'react'
import {data8} from "../data.jsx";
import Card4a from "../Component/Card4a.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Infoentrees from "../Component2/Infoentrees.jsx";

export default function Detailsrecette4() {

    const [category, setCategory] = useState('');
    const [produits, setProduits] = useState([]);

    function getProduitByCategory() {
        let proByCat = data8.filter(item=>item.image.includes(category))
        setProduits(proByCat)
    }

    useEffect(() => {
        getProduitByCategory()
    }, [category]);

    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage />
            <Loader />
            <h1 className="display-4 mb-4"
                style={{fontFamily: "Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}} >Les
                délices du GreenFood </h1>
            {/*<Infoentrees />*/}

            <h2 className="text-success text-center display-6 pt-5" style={{fontFamily:"cambria"}}>45
                Recettes "Appéritifs et <br/> bouchées"</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’apéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits.map((item,index)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index}>
                                <Card4a
                                    produit={item}
                                />
                            </div>
                        )
                    })
                }
            </div>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
