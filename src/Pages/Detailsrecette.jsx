import React, {useEffect, useState} from 'react'
import {data8, data9, data10, data11, data12, data13 } from "../data.jsx";
import Card4a from "../Component/Card4a.jsx";
import Card4b from "../Component/Card4b.jsx";
import Card4c from "../Component/Card4c.jsx";
import Card4d from "../Component/Card4d.jsx";
import Card4e from "../Component/Card4e.jsx";
import Card4f from "../Component/Card4f.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Infoentrees from "../Component2/Infoentrees.jsx";

export default function Detailsrecette() {

    const [category, setCategory] = useState('');

    const [produits, setProduits] = useState([]);
    const [produits2, setProduits2] = useState([]);
    const [produits3, setProduits3] = useState([]);
    const [produits4, setProduits4] = useState([]);
    const [produits5, setProduits5] = useState([]);
    const [produits6, setProduits6] = useState([]);


    useEffect(() => {
        let proByCat = data8.filter(item=>item.image.includes(category))
        setProduits(proByCat)
        let proByCat2 = data9.filter(item2=>item2.image.includes(category))
        setProduits2(proByCat2)
        let proByCat3 = data10.filter(item2=>item2.image.includes(category))
        setProduits3(proByCat3)
        let proByCat4 = data11.filter(item3=>item3.image.includes(category))
        setProduits4(proByCat4)
        let proByCat5 = data12.filter(item3=>item3.image.includes(category))
        setProduits5(proByCat5)
        let proByCat6 = data13.filter(item3=>item3.image.includes(category))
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

            <h2 className="text-success text-center display-6 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes d'appéritifs et <br/> d'amuse-bouche</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits.map((item,index)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4"  key={index}>
                                <Card4a
                                    produit={item}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Salades</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits2.map((item2,index2)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index2}>
                                <Card4b
                                    produit={item2}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Terrines</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits3.map((item3,index3)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index3}>
                                <Card4c
                                    produit={item3}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Soupes</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits4.map((item4,index4)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index4}>
                                <Card4d
                                    produit={item4}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Tartinades</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around">
                {
                    produits5.map((item5,index5)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index5}>
                                <Card4e
                                    produit={item5}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <h2 className="text-success text-center display-6 mt-5 pt-5" style={{fontFamily:"cambria"}}>Les
                Recettes de Grillades</h2>
            <p className="px-4" style={{fontSize: "25px", textAlign: "justify"}}>Découvrez des recettes d’appéritifs 100 % végétales et épatez
                vos convives.
                Classiques ou revisitées, elles se laissent picorer pour un dîner réussi !
            </p>

            <div className="row row-gap-4 justify-content-around mb-4">
                {
                    produits6.map((item6,index6)=>{
                        return(
                            <div className="col-md-6 col-lg-3 beauty2 ms-4" key={index6}>
                                <Card4f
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
        /*Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem, commodi.*/
        /*Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid blanditiis culpa doloremque, eveniet facere itaque, maiores, nam obcaecati porro provident repellendus temporibus voluptas? Dolor hic iusto magni natus pariatur quis?*/
        /*Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur dolorem doloremque iure nemo numquam, obcaecati quod velit. Alias iusto laboriosam placeat quod. Accusamus, animi aperiam aspernatur dolor dolores esse labore molestias nemo non omnis optio quidem reiciendis reprehenderit temporibus, vel. Doloribus id iure minus praesentium quasi temporibus? Facere nam, reprehenderit.*/
        /*Lorem ipsum dolor sit amet, consectetur adipisicing elit. A consectetur cum, dolorem doloremque ducimus error eum eveniet ex fuga impedit ipsam iusto magnam nihil nisi nulla numquam obcaecati officiis qui quia quidem recusandae repellat reprehenderit suscipit temporibus unde velit voluptatum. Beatae doloremque, explicabo, in laboriosam minima placeat provident quod rem soluta tempore totam voluptatum. A aut dolorem, eos fugiat fugit itaque libero mollitia nisi quis quisquam quos reprehenderit sequi totam!*/
    )
}
