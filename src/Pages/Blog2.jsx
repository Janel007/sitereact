import React from 'react'
import {Link} from "react-router-dom";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";

export default function Blog2() {
    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage />
            <Loader />
            <main className="container">
                <div className="row">
                    <p className="bg-dark-subtle fs-1 fw-bold text-capitalize shadow text-center mt-5"
                       id="Pâques">SPECIAL FÊTE DE PÂQUES </p>
                    <div className="row mt-5 justify-content-around">
                        <img src="../../image/Paques 1.jpeg" className="col-md-6 col-lg-4"
                             style={{height: "200px", borderRadius: "8%"}} alt=""/>
                            <p className="fs-4 text-center col-md-6 col-lg-7 mt-3">Déjeuner du jour de la pâque au
                                GreenFood. Profitez d'un service inoubliable et d'un menu de cinq plats signé par les
                                chefs exécutifs Aymeric Laurent KENFACK et Isabelle SANDRA pour vous (si vous êtes seul) ou vos invités (si vous êtes accompagné)
                                .</p>
                    </div>
                    <p className="fs-4 text-center mt-3">Au programme, un match de gala qui opposera les deux chefs en
                        confrontation directe, et qui seront notés par nos convives (c'est-à-dire Vous ou vos invités). L'ensemble des
                        activités se déroulera dans notre salle de réceptions, et seuls nos clients les plus fidèles
                        pourront prendre part à cet évènement.</p>
                    <div className="row justify-content-around">
                        <p className="fs-4 text-center col-md-6 col-lg-7 mt-4">Cette initiative a été lancée pour la
                            première fois l'année passée à la même date, et c'est le chef Jacques Mvondo qui l'avait
                            remporté. Il sera donc compté comme juge tout comme vous. Rendez-vous donc ce jour pour ne rien rien rater, vous ne
                            serez pas déçu.</p>
                        <img src="../../public/image2/expert-gastronomie-debout-dans-cuisine-professionnelle-du-restaurant-bras-croises-tout-souriant-camera-chef-cuisinier-confiant-portant-uniforme-cuisine-tout-preparant-ingredients-pour-service-du-diner_482257-41988.avif" className="col-md-6 col-lg-4"
                             style={{height: "200px", filter: "brightness(110%)", borderRadius: "8%"}} alt=""/>
                    </div>
                </div>
            </main>

            <main className="container">
                <div className="row">
                    <p className="bg-dark-subtle fs-1 fw-bold text-capitalize shadow text-center mt-5"
                       id="Ramadan">SPECIAL FÊTE DU RAMADAN</p>
                    <div className="row mt-5 justify-content-around">
                        <img src="../../image/Ramadan.jpeg" className="col-md-6 col-lg-4"
                             style={{height: "200px", borderRadius: "8%"}} alt=""/>
                            <p className="fs-4 text-center col-md-6 col-lg-7 mt-5">Rien que pour la journée de tout
                                les musulmans au sein du GreenFood, bénéficiez de nos réductions les plus favorables. Des
                                Offres exceptionnelles envers nos convives y seront à l'ordre du jour.</p>
                    </div>
                    <div className="row mt-5 justify-content-around">
                        <p className="fs-4 text-center mt-4 col-md-6 col-lg-7">Au programme, trois jeux auxquels les
                            gagnants recevront chacun une carte d'abonnement qui leur permettra d'obtenir en bonus un
                            dessert gratuit pour leur invité et au choix lors de leur prochaine commande. </p>
                        <img src="../../image/Abonnement2.jpeg" className="col-md-6 col-lg-4"
                             style={{height: "200px", borderRadius: "8%"}} alt=""/>
                    </div>

                    <div className="row mt-5">
                        <img src="../../image/chef6.jpeg" className="col-md-6 col-lg-4"
                             style={{height: "200px", borderRadius: "8%"}} alt=""/>
                            <p className="fs-4 text-center col-md-6 col-lg-7 mt-5">Cette initiative a été lancée pour la
                                première fois l'année passée à la même date, et c'est le chef Aymeric Laurent KENFACK
                                qui en est l'initiateur. Rendez-vous donc ce jour, vous ne serez pas déçu.</p>
                    </div>
                </div>
            </main>

            <main className="container">
                <div className="row">
                    <p className="bg-dark-subtle fs-1 fw-bold text-capitalize shadow text-center mt-5"
                       id="Reveillon">SPECIAL FÊTE DU TRAVAIL</p>
                    <div className="row mt-5 justify-content-around">
                        <img src="../../image/360_F_535849732_mkz4wHgkWyNUAMqVZz5U19z67i7fbPiM.jpg" className="col-md-6 col-lg-4"
                             style={{height: "200px", filter: "brightness(160%)", borderRadius: "8%"}} alt=""/>
                            <p className="fs-4 text-center col-md-6 col-lg-7 mt-5">La pâques de 2024 au GreenFood.
                                Célébrez la chez nous dans nos locaux en famille ou entre amis et passez une soirée
                                inoubliable. Des oeufs et des lapins au chocolat vous attendrons ce jour, alors venez
                                nombreux. </p>
                    </div>
                    <div className="row mt-5 justify-content-around">
                        <p className="fs-4 text-center mt-4 col-md-6 col-lg-7">Au programme, des menus diversifiés et
                            variés vous attendent. Avec bien-sur la fameuse promotion du plat offert après achat. Mais
                            seuls les clients déja enregistrés pourront en bénéficiez.</p>
                        <img src="../../image/fond-fete-du-travail-realiste_23-2149374017.jpg" className="col-md-6 col-lg-4"
                             style={{height: "200px", borderRadius: "8%"}} alt=""/>
                    </div>

                    <main className="container-fluid mt-5">
                        <div className="row justify-content-evenly">
                            <div className="col-md-6 col-lg-5" id="Prix spécial">
                                <p className="text-capitalize fs-1 fw-bold shadow mt-2 p-4 text-center bg-dark-subtle">Nos
                                    Prix Spéciaux</p>
                                <div className="card">
                                    <img src="../../image/médaille-clair.jpeg" className="card-img-top" alt="..."/>
                                        <div className="card-body">
                                            <h5 className="card-title">Prix-Spécial -Du-GREEN</h5>
                                            <p className="card-text">Au concours du Sydney Morning Herald Good Food
                                                Guide 2024 Awards, très honorés nous sommes d'avoir obtenu trois
                                                médailles d'or et une de bronze au concours de cette année.
                                                <br/>En outre, La Top Liste des 1000 Restaurants 2024: Nous sommes
                                                    honorés d'avoir obtenu la 107ème place dans le classement des 1000
                                                    meilleurs restaurants de La Liste mondiale.</p>
                                        </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-5" id="Menus">
                                <p className="text-capitalize fs-1 fw-bold shadow mt-2 p-4 text-center bg-dark-subtle">Nos
                                    Menus</p>
                                <div className="card">
                                    <img src="../../image/champagne-clair.jpeg" className="card-img-top" alt="..."/>
                                        <div className="card-body">
                                            <h5 className="card-title">Accord Avec Du Champagne</h5>
                                            <p className="card-text">Accord de champagne au GreenFood À l'approche des
                                                fêtes de fin d'année, nous espérons célébrer avec vous autour d'un
                                                excellent champagne.
                                                <br/>Comme le dit son slogan, <strong>Your Food, your Health.</strong>Notre
                                                    objectif est de vous satisfaire.</p>
                                        </div>
                                </div>
                            </div>
                        </div>
                    </main>

                </div>
            </main>

            <div className="container-fluid pb-5">
                <div className="row">
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card2 text-center">
                        <p className="fs-2 text-white opacity-75">EVENEMENT SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="card-title fs-3 text-white opacity-75">SPECIAL FÊTE DE PÂQUES</h5>
                            <p className="card-text text-white fs-6 opacity-75">La pâques de 2024 au GreenFood.
                                Célébrez la chez nous dans nos locaux en famille ou entre amis et passez une soirée
                                inoubliable. Des oeufs au chocolat et des lapins vous attendrons ce jour, alors
                                venez nombreux.</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card1 text-center">
                        <p className="fs-2 text-white opacity-75">EVENEMENT SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="card-title fs-3 text-white opacity-75">SPECIAL FETE DU RAMADAN</h5>
                            <p className="card-text text-white fs-6 opacity-75">Pour le jour du Ramadan au GreenFood, profitez d'un service inoubliable et d'un menu de cinq plats signé par
                                les chefs exécutifs Aymeric Laurent KENFACK et Isabelle SANDIE durant toute la période.</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card3 text-center">
                        <p className="fs-2 text-white opacity-75">EVENEMENT SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="fs-3 card-title text-white opacity-75">SPECIAL FÊTE DU TRAVAIL</h5>
                            <p className="card-text text-white fs-6 opacity-75">Rien que pour la journée de toutes
                                les mamans au sein du GreenFood, bénéficiez de nos réductions les plus favorables.
                                Des Offres exceptionnelles envers nos convives y seront à l'ordre du jour.</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card4 text-center">
                        <p className="fs-2 text-white opacity-75">PRIX SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="card-title fs-3 text-white opacity-75">TROIS MEDAILLES D'OR</h5>
                            <p className="card-text text-white fs-6 opacity-75">Au concours du Sydney Morning Herald
                                Good Food Guide 2024 Awards, très honorés nous sommes d'avoir obtenu trois médailles
                                d'or et une de bronze au concours de cette année.</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card5 text-center">
                        <p className="fs-2 text-white opacity-75">MENU SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="card-title fs-3 text-white opacity-75">ACCORD AVEC DU CHAMPAGNE</h5>
                            <p className="card-text text-white fs-6 opacity-75">Accord de champagne au GreenFood À
                                l'approche des fêtes de fin d'année, nous espérons célébrer avec vous autour d'un
                                excellent champagne..</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4 pt-5 pb-5 card6 text-center">
                        <p className="fs-2 text-white opacity-75">PRIX SPÉCIAL</p>
                        <hr className="text-white"/>
                        <div>
                            <h5 className="card-title fs-3 text-white opacity-75">LA LISTE 1000</h5>
                            <p className="card-text text-white fs-6 opacity-75">La Top Liste des 1000 Restaurants
                                2024: Nous sommes honorés d'avoir obtenu la 107<sup>ème</sup> place dans le
                                classement des 1000 meilleurs restaurants de La Liste mondiale.</p>
                        </div>
                        <Link to="/Blog2">
                            <button type="button" className="btn btn-outline-light btn-lg mt-4">Visiter la Page
                            </button>
                        </Link>
                    </div>
                </div>

            </div>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
