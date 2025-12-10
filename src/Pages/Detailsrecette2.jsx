import React, {useEffect, useState} from 'react'
import {data14, data15, data16, data17, data18, data19} from "../data.jsx";
import Card4g from "../Component/Card4g.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Infoentrees from "../Component2/Infoentrees.jsx";
import Card4h from "../Component/Card4h.jsx";
import Card4i from "../Component/Card4i.jsx";
import Card4j from "../Component/Card4j.jsx";
import Card4k from "../Component/Card4k.jsx";
import Card4l from "../Component/Card4l.jsx";

export default function Detailsrecette2() {

    const [category, setCategory] = useState('');

    const [produits, setProduits] = useState([]);
    const [produits2, setProduits2] = useState([]);
    const [produits3, setProduits3] = useState([]);
    const [produits4, setProduits4] = useState([]);
    const [produits5, setProduits5] = useState([]);
    const [produits6, setProduits6] = useState([]);


    useEffect(() => {
        let proByCat = data14.filter(item=>item.image.includes(category))
        setProduits(proByCat)
        let proByCat2 = data15.filter(item2=>item2.image.includes(category))
        setProduits2(proByCat2)
        let proByCat3 = data16.filter(item2=>item2.image.includes(category))
        setProduits3(proByCat3)
        let proByCat4 = data17.filter(item3=>item3.image.includes(category))
        setProduits4(proByCat4)
        let proByCat5 = data18.filter(item3=>item3.image.includes(category))
        setProduits5(proByCat5)
        let proByCat6 = data19.filter(item3=>item3.image.includes(category))
        setProduits6(proByCat6)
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

            <h2 className="text-success text-center display-6 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Plats <br/> Traditionnels</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits.map((item,index)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index}>
                                <Card4g
                                    produit={item}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Certains Plats <br/> Complets</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits2.map((item2,index2)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index2}>
                                <Card4h
                                    produit={item2}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Légumes </h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits3.map((item3,index3)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index3}>
                                <Card4i
                                    produit={item3}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Pâtes, Macaronis <br/> et Riz</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits4.map((item4,index4)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index4}>
                                <Card4j
                                    produit={item4}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Fast-Food</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits5.map((item5,index5)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index5}>
                                <Card4k
                                    produit={item5}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Fécules</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around mb-4">
                {
                    produits6.map((item6,index6)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index6}>
                                <Card4l
                                    produit={item6}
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
