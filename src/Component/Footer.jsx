import React from 'react'
import {Link} from "react-router-dom";
import {FaFacebook, FaInstagramSquare, FaTwitter, FaWhatsapp} from "react-icons/fa";

export default function Footer() {
    return (
        <footer>
            <div className="container-fluid py-1" style={{backgroundColor: "#9aa4cb"}}>
                <div className="container">
                    <p className="display-4 parafooter fw-bolder">GreenFood</p>
                    <p className="fs-2 fw-lighter parafooter">Your Food, your Health !</p>
                    <div className="row">
                        <div className="col-lg-3 mt-2">
                            <h4 className="fw-bold">Switcher entre les pages</h4>
                            <div className="mb-2">
                                <ul>
                                    <li className="foot"><Link className="foot1 text-black" to="/">Accueil</Link></li>
                                    <li className="foot"><Link className="foot1 text-black" to="/Carte">Carte</Link></li>
                                    <li className="foot"><Link className="foot1 text-black" to="/Recettes">Recettes</Link></li>
                                    <li className="foot"><Link className="foot1 text-black" to="/Actualités">Actualités</Link></li>
                                    <li className="foot"><Link className="foot1 text-black" to="/Blog">Blog</Link></li>
                                    <li className="foot"><Link className="foot1 text-black" to="/Réservation">Réservation</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 mt-2">
                            <h4 className="fw-bold">Localisation</h4>
                            <p className="mb-5">
                                Restaurant GreenFood Bonapriso rue Dominique Savio <br/>
                                Téléphone: 675750282 / 693959375
                            </p>

                        </div>
                        <div className="col-lg-3 mt-2">
                            <h4 className="fw-bold">Horaires d'ouverture</h4>
                            <p className="mb-5">
                                DEJEUNER <br/>
                                Lundi a Dimanche <br/>
                                Réservations de 7h a 20h <br/>
                                et le Dimanche de 10h 0 15h <br/>

                                DINER <br/>
                                Lundi a Samedi <br/>
                                Réservations de 12h a 20h30 <br/>
                            </p>
                        </div>
                        <div className="col-lg-3 mt-2">
                            <h4 className="fw-bold">Nos réseaux sociaux</h4>
                            <ul>
                                <Link to="https://www.facebook.com" className="px-2"
                                ><FaFacebook style={{height: "35px", width: "35px", color:"black"}}/></Link>
                                <Link to="https://www.twitter.com" className="px-2"
                                ><FaTwitter style={{height: "35px", width: "35px", color:"black"}}/></Link>
                                <Link to="https://www.instagram.com" className="px-2"
                                ><FaInstagramSquare style={{height: "35px", width: "35px", color:"black"}}/>
                                </Link>
                                <Link to="https://www.whatsapp.com" className="px-2"
                                ><FaWhatsapp style={{height: "35px", width: "35px", color:"black"}}/>
                                </Link>
                            </ul>
                        </div>

                    </div>
                </div>
                <p className="text-center fs-5"> ©2026 HTTC by Janis, Inc@corp All rights reserved </p>
            </div>
            <hr/>
        </footer>
    )
}
