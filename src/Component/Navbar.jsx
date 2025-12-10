import React, {useState} from 'react'
import {NavLink} from "react-router-dom";
import "./css/Navbar.css";
import {FaRegUser, FaShoppingCart} from "react-icons/fa";
import {useStore} from "../../store.jsx";
import {data3} from "../data.jsx";

//import { Anchor } from 'antd';

//const { Link } = Anchor

export default function Navbar(produit, {OnSearch}) {

     const CARD = useStore((state) => state.CARD)

    return (
        <>
            <nav className="navbar navbar-expand-lg sticky-top mb-3">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/"><img src="image/Logo%2011.png" alt="Logo" style={{height: "100px", width: "125px", marginLeft: "25px"}}/></NavLink>
                    <input type="search" className="form-control text-primary d-lg-none mb-2" id="search2"
                           placeholder="Entrez une Recherche"/>
                    <section className="d-lg-none mb-1">
                        <NavLink to="#"><i className="fas fa-search me-3" style={{color: "white"}}></i></NavLink>
                        <NavLink to="pages/inscription/inscription2.html"> <i className="fa-solid fa-user icon mx-4"
                                                                              style={{color: "white"}}></i></NavLink>
                    </section>
                    <button className="navbar-toggler bg-dark-subtle" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">

                        <ul className="navbar-nav m-auto mb-2 mb-lg-0">
                            <li className="nav-item px-3">
                                <NavLink className={({isActive})=>isActive?'nav-link actives':'nav-link'} aria-current="page" to="/">Accueil</NavLink>
                            </li>

                            <li className="nav-item dropdown px-3">
                                <NavLink className={({isActive})=>isActive?'nav-link actives':'nav-link'} to="/Carte">Carte
                                </NavLink>
                                {/*
                                <ul className="dropdown-menu">
                                    <li><NavLink className="dropdown-item" to="#">Nos Entrées et Appéritifs</NavLink></li>
                                    <li><NavLink className="dropdown-item" to="#">Nos Plats</NavLink></li>
                                    <li><NavLink className="dropdown-item" to="#">Nos Desserts</NavLink></li>
                                    <li><NavLink className="dropdown-item" to="#">Nos Cocktails</NavLink></li>
                                </ul>
                                */}
                            </li>
                            <li className="nav-item px-3">
                                <NavLink className={({isActive})=>isActive?'nav-link actives':'nav-link'} to="/Recettes">Recettes</NavLink>
                            </li>
                            <li className="nav-item px-3">
                                <NavLink className={({isActive})=>isActive?'nav-link actives':'nav-link'} to="/Actualites">Actualités</NavLink>
                            </li>
                            <li className="nav-item px-3">
                                <NavLink className={({isActive})=>isActive?'nav-link actives':'nav-link'} to="/Blog">Blog</NavLink>
                            </li>

                        </ul>
                        <section className="d-none d-md-none d-lg-block d-lg-flex">
                            <input type="search" className="form-control text-primary d-lg-block mb-2" id="search"
                                   placeholder="Entrez une Recherche"/>
                            <button className="btn btn-success ms-4" style={{height:"36px"}}>Rechercher</button>
                            <NavLink to="#"><i className="fas fa-search me-3 cible" style={{color: "white"}}></i></NavLink>
                            <NavLink to="pages/inscription2/"><i className="fa-solid fa-user icon mx-4"
                                                                                 style={{color: "white"}}></i></NavLink>
                        </section>
                        <ul className="navbar-nav" style={{display : "flex"}}>
                            <li className="nav-item d-none d-md-none d-lg-block" style={{listStyleType: "none"}}>
                                <NavLink to="/Panier">
                                    <FaShoppingCart style={{width: "40px", height: "35px", color:"darkgreen"}}/>
                                </NavLink>
                            </li>
                            <li className="d-none d-md-none d-lg-block me-5">
                                <p className="fs-4">({CARD.length})</p>
                            </li>
                            <ul className="d-flex">
                                <li className="nav-item d-lg-none d-md-block mb-2" style={{listStyleType: "none"}}>
                                    <NavLink to="/Panier">
                                        <FaShoppingCart style={{width: "30px", height: "25px", color:"darkgreen"}}/>
                                    </NavLink>
                                </li>
                                <li className="d-lg-none d-md-block me-5">
                                    <p className="fs-5">({CARD.length})</p>
                                </li>
                            </ul>
                            <li className="nav-item d-none d-md-none d-lg-block me-5" style={{listStyleType: "none"}}>
                                <NavLink className="nav-link" to="/Inscription2"><FaRegUser style={{width: "40px", height: "35px"}}/>
                                </NavLink>
                            </li>
                            <li className="nav-item d-lg-none d-md-block mb-5 ms-3" style={{listStyleType: "none"}}>
                                <NavLink className="nav-link" to="/Inscription2"><FaRegUser style={{width: "30px", height: "25px"}}/>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
