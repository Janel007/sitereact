import React from 'react'
import {Link} from "react-router-dom";
import "./css/Actualites.css";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";

export default function Actualites() {

    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage/>
            <Loader />
                <p className="fs-1 fw-bold text-center text-capitalize mt-3 shadow p-3 bg-dark-subtle" id="actualites">Actualités /
                    Communauté presse</p>
                <section className="container-fluid">
                    <main className="row column-gap-4 row-gap-5 justify-content-around">
                        <img src="image/Logo%203.png" style={{height: "200px"}} className="col-md-6 col-lg-2 rounded-5"
                             alt=""/>
                        <div className="col-md-6 col-lg-5">
                            <p className="fs-2 fw-semibold">
                                GreenFood® lance le Nutri-Score et conforte son approche
                                nutritionnelle avec 90% de son coeur de gamme noté A et B
                            </p>
                            <p>mercredi 1 juin 2023 - GreenFood déploie l’affichage du Nutri-Score dans l’ensemble des
                                restaurants du Cameroun et sur ses plateformes digitales à compter du 1er juin 2024.
                                L’évaluation de 28 recettes emblématiques de l’offre a été réalisée en partenariat avec
                                un laboratoire camerounais indépendant, leader mondial de la bio-analyse.
                                <br/>Lancé de manière volontaire et dès à présent appliqué à une sélection de repas et
                                l’ensemble des wraps, salades, accompagnements et desserts de l’offre ; l’indicateur
                                est destiné à guider les consommateurs vers des choix nutritionnels plus avisés. Le
                                label est désormais présent sur le site internet de l’enseigne, les portails des
                                agrégateurs et son application mobile. Pour plus d'informations, consultez
                                l'Enseigne.
                            </p>
                            <button type="button" className="btn btn-primary" data-bs-toggle="modal"
                                    data-bs-target="#exampleModal">
                                Parcourir
                            </button>

                            <div className="modal fade" id="exampleModal" tabIndex="-1"
                                 aria-labelledby="exampleModalLabel" aria-hidden="true">
                                <div className="modal-dialog">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h1 className="modal-title fs-5" id="exampleModalLabel">L'Enseigne</h1>
                                            <button type="button" className="btn-close" data-bs-dismiss="modal"
                                                    aria-label="Close"></button>
                                        </div>
                                        <div className="modal-body">
                                            Il nous est impossible pour le moment de vous amener sur cette page.
                                            Veuillez réesayez plus tard.
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary"
                                                    data-bs-dismiss="modal">Close
                                            </button>
                                            <button type="button" className="btn btn-primary">Réesayez</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <hr/>
                            <img src="../../image/old-geographical-globe-map-book-260nw-2311165765.webp"
                                 style={{borderTopLeftRadius: "30px", borderTopRightRadius: "30px"}} alt=""/>
                            <p className="fs-2 fw-bold">L'histoire de GreenFood®</p>
                            <p className="overflow-y-auto" style={{height: "125px"}}>Lorem ipsum dolor sit amet,
                                consectetur adipisicing elit. Ab aliquid aut blanditiis cupiditate doloribus
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus ad alias
                                amet asperiores assumenda, beatae commodi consequatur distinctio enim et
                                excepturi facere hic in ipsam labore libero minima minus neque nostrum quam quia
                                quisquam quos reiciendis reprehenderit sed tempora tempore ut velit veritatis,
                                voluptatem. Ad aliquam deleniti doloribus in inventore itaque laudantium,
                                possimus praesentium quae quam, quis quisquam voluptatibus. Aliquam assumenda,
                                consequatur delectus ea iste non officiis omnis perspiciatis porro possimus, qui
                                quisquam recusandae rerum sapiente tempora. Accusantium aliquam blanditiis
                                consequuntur doloribus hic illo libero maiores qui quod repudiandae sit, tempora
                                ut, voluptate. Ducimus iure laboriosam nisi quam, ut voluptate. ducimus eligendi
                                eos error esse excepturi fuga fugiat harum ipsum labore, magnam nobis nostrum
                                obcaecati officiis perferendis quae quam quod repellendus saepe, sequi sint vel
                                vero voluptas. Commodi, fuga fugiat incidunt ipsum magni porro quas sapiente
                                voluptatibus. Aliquam at est et nemo possimus tempore temporibus! Accusamus
                                accusantium, ad aliquid consectetur culpa cupiditate deleniti deserunt
                                distinctio, dolorem dolores ea eligendi excepturi exercitationem explicabo fuga
                                fugit hic illo ipsa ipsum labore laborum minus molestiae mollitia necessitatibus
                                odio officia pariatur quas quidem ut vel velit vitae voluptate voluptates.
                                Vel?</p>
                        </div>
                    </main>
                </section>
                <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle" id="locaux">Nos
                    locaux pour nos différentes convives </p>
                <main className="container">
                    <div className="row row-cols-1 row-cols-md-3 g-4">
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Restaurant15.jpeg" className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LA TERRASSE</h5>
                                    <p className="card-text">This is a wider card with supporting text below as a
                                        natural lead-in to additional content. This content is a little bit longer.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Salle%20de%20réception.jpeg" className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LA SALLE DE RECEPTION</h5>
                                    <p className="card-text">This card has supporting text below as a natural lead-in to
                                        additional content.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Bar.jpeg" className="card-img-top" style={{height: "278px"}} alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LE BAR / LA CAFETERIE / LA CAISSE</h5>
                                    <p className="card-text">This is a wider card with supporting text below as a
                                        natural lead-in to additional content. This card has even longer content than
                                        the first to show that equal height action.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row row-cols-1 row-cols-md-3 g-4">
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Cave.jpeg" className="card-img-top" style={{height: "278px"}} alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LA CAVE</h5>
                                    <p className="card-text">This is a wider card with supporting text below as a
                                        natural lead-in to additional content. This content is a little bit longer.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Cuisine.jpeg" className="card-img-top" style={{height: "278px"}}
                                     alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LA CUISINE</h5>
                                    <p className="card-text">This card has supporting text below as a natural lead-in to
                                        additional content.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/Sanitaire.jpeg" className="card-img-top" style={{height: "278px"}}
                                     alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">LES SANITAIRES</h5>
                                    <p className="card-text">This is a wider card with supporting text below as a
                                        natural lead-in to additional content. This card has even longer content than
                                        the first to show that equal height action.</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle" id="chefs">Nos
                    Chefs les plus prestigieux</p>
                <main className="container">
                    <div className="row row-cols-1 row-cols-md-3 g-4">
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../image/chef6.jpeg" className="card-img-top" style={{height: "278px"}} alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">Aymeric Laurent KENFACK</h5>
                                    <p className="card-text">Titre: Chef patissier <br/>32ans <br/>Superviseur</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../public/image2/chef-feminin-plateau-nourriture-main-isole-blanc_70216-4205.avif" className="card-img-top" style={{height: "278px"}} alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">Isabelle SANDRA</h5>
                                    <p className="card-text">Titre: Chef de rang de room service<br/>28ans <br/>Hôtesse de
                                        salle</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card h-100">
                                <img src="../../public/image2/expert-gastronomie-debout-dans-cuisine-professionnelle-du-restaurant-bras-croises-tout-souriant-camera-chef-cuisinier-confiant-portant-uniforme-cuisine-tout-preparant-ingredients-pour-service-du-diner_482257-41988.avif" className="card-img-top" style={{height: "278px"}}
                                     alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">Jacques François MVONDO</h5>
                                    <p className="card-text">Titre: Chef traiteur <br/>35ans <br/>Entremetteur</p>
                                </div>
                                <div className="card-footer">
                                    <small className="text-body-secondary">Dernière mise à jour il y'a 12 jours</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>


                <main className="container-fluid mt-5">
                    <div className="row justify-content-evenly">
                        <div className="col-md-6 col-lg-5" id="Réduction">
                            <p className="text-capitalize fs-1 fw-bold shadow mt-2 p-4 text-center bg-dark-subtle">Nos
                                Réductions</p>
                            <div className="card">
                                <img src="../../public/image2/boites-rouges-differentes-reductions_1156-441.jpg" style={{width: "560px", height: "350px"}} className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">Spécial-Promo-Fin-D'Anée</h5>
                                    <p className="card-text">10% de réduction sur tous nos plats et à tous nos convives
                                        gagnant à l'épreuve du tirage au sort qui se tiendra ce 24 décembre
                                        2023.<br/> NB:Pour bénéficier de cela, inscrivez-vous dès maintenant sur notre
                                        site <Link to="../connexion/user.html">www.greenfood.com</Link> . Seuls les 10
                                        premiers seront choisis.</p>
                                    <Link to="../inscription/inscription.html" className="btn btn-primary">S'inscrire</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-5" id="Livraison">
                            <p className="text-capitalize fs-1 fw-bold shadow mt-2 p-4 text-center bg-dark-subtle">Nos
                                Livraisons</p>
                            <div className="card">
                                <img src="../../public/image2/gros-plan-livreur-colis_23-2149095886.jpg" style={{height: "350px"}} className="card-img-top" alt="..."/>
                                <div className="card-body">
                                    <h5 className="card-title">Nos-Services-Livraison</h5>
                                    <p className="card-text">Commandez de partout dans la ville de Douala. Le service
                                        est rapide, fiable et totalement gratuit. Nos équipes environnent les 3/4 de la
                                        ville, et en cas de soucis, vous avez droit à la prime <em>"d'un repas acheté,
                                            un offert".</em> A la seule condition que celui-ci soit du même prix.
                                        <br/>Comme le dit son slogan, <strong>Your Food, your Health.</strong>Notre
                                        objectif est de vous satisfaire.</p>
                                    <Link to="#" className="btn btn-primary">Commander</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle"
                   id="Evènements">Nos Evènements</p>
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
