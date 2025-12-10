import React, {useEffect, useState} from 'react'
import {data20, data21, data22, data23, data24, data25} from "../data.jsx";
import Card4m from "../Component/Card4m.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Infoentrees from "../Component2/Infoentrees.jsx";
import Card4n from "../Component/Card4n.jsx";
import Card4o from "../Component/Card4o.jsx";
import Card4p from "../Component/Card4p.jsx";
import Card4q from "../Component/Card4q.jsx";
import Card4r from "../Component/Card4r.jsx";

export default function Detailsrecette2() {

    const [category, setCategory] = useState('');

    const [produits, setProduits] = useState([]);
    const [produits2, setProduits2] = useState([]);
    const [produits3, setProduits3] = useState([]);
    const [produits4, setProduits4] = useState([]);
    const [produits5, setProduits5] = useState([]);
    const [produits6, setProduits6] = useState([]);


    useEffect(() => {
        let proByCat = data20.filter(item=>item.image.includes(category))
        setProduits(proByCat)
        let proByCat2 = data21.filter(item2=>item2.image.includes(category))
        setProduits2(proByCat2)
        let proByCat3 = data22.filter(item2=>item2.image.includes(category))
        setProduits3(proByCat3)
        let proByCat4 = data23.filter(item3=>item3.image.includes(category))
        setProduits4(proByCat4)
        let proByCat5 = data24.filter(item3=>item3.image.includes(category))
        setProduits5(proByCat5)
        let proByCat6 = data25.filter(item3=>item3.image.includes(category))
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
                Recettes de Gâteaux et <br/> de Tartes</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits.map((item,index)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index}>
                                <Card4m
                                    produit={item}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Glaces et Crème</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits2.map((item2,index2)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index2}>
                                <Card4n
                                    produit={item2}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Verrines et <br/> de Milk-shake</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits3.map((item3,index3)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index3}>
                                <Card4o
                                    produit={item3}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Brownies et <br/> de Biscuits</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits4.map((item4,index4)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index4}>
                                <Card4p
                                    produit={item4}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Fondant et Fruits</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits5.map((item5,index5)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index5}>
                                <Card4q
                                    produit={item5}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Crêpes</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around mb-4">
                {
                    produits6.map((item6,index6)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index6}>
                                <Card4r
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
