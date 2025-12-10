import React, {useEffect, useState} from 'react'
import {Link} from "react-router-dom";
import {data} from "../data.jsx";
import Card from "../Component/Card.jsx";
import "./css/Accueil.css"
import TopPage from "../Component/TopPage.jsx";
import Upbutton from "../Component/Upbutton.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";

export default function Accueil() {

    const [category, setCategory] = useState('');
    const [produits, setProduits] = useState([]);

    function getProduitByCategory() {
        let proByCat = data.filter(item=>item.category.includes(category))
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
            <section className="container w-100" id="accueil">
                <main className="row row-gap-5">
                    <div>
                        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                            <div className="carousel-indicators">
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active"
                                        aria-current="true" aria-label="Slide 1"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1"
                                        aria-label="Slide 2"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2"
                                        aria-label="Slide 3"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplayingl" data-bs-slide-to="3"
                                        aria-label="Slide 4"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="4"
                                        aria-label="Slide 5"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="5"
                                        aria-label="Slide 6"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="6"
                                        aria-label="Slide 7"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="7"
                                        aria-label="Slide 8"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="8"
                                        aria-label="Slide 9"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="9"
                                        aria-label="Slide 10"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="10"
                                        aria-label="Slide 11"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="11"
                                        aria-label="Slide 12"></button>
                                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="12"
                                        aria-label="Slide 13"></button>

                            </div>
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img src="../../public/image2/close-up-caesar-salad-with-chicken-tomato-lettuce-olives-crackers-parmesan-cheese-white-plate-dark-tree-bark_015647.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "55px"}}>Boêuf rôti, à la sarriette et riz pilaf</h5>
                                            <p className="p-2 fs-4">Des saveurs inspirées par les saisons.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/creme-glacee-aux-fruits_1057389-34512.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "50px"}}>Crème glacée Fraise / Vanille / Chocolat</h5>
                                            <p className="p-2 fs-4">Où chaque saveur raconte une histoire.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/assiette-viande-pommes-terre-souce_144627-24311.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Pommes de terre à la viande</h5>
                                            <p className="p-2 fs-4">Dégustez et appréciez de la qualité.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/assortiment-morceaux-gateau_114579-28235.jpg" className="d-block w-100"
                                        style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "56px"}}>Assortiment de gâteaux patisserie</h5>
                                            <p className="p-2 fs-4">Pour l'amour d'un délicieux repas.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/farfalle-pates-ble-dur-boulettes-viande-filet-poulet-au-four-sauce-tomate-salade-dans-bol_2829-11169.jpg"
                                        style={{height: "500px", filter: "brightness(50%)"}} className="d-block w-100"
                                        alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75"
                                                style={{fontSize: "51px"}}>Farfalle grecque + boulettes de volaille</h5>
                                            <p className="p-2 fs-4">Des saveurs inspirées par les saisons.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/crepes-aux-fraises-chocolat-decorees-feuilles-menthe_2829-13861.jpg" className="d-block w-100"
                                        style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Crêpes aux fraises et au chocolat</h5>
                                            <p className="p-2 fs-4">Où chaque saveur raconte une histoire.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../image/plats/Crumble-de-pommes-a-la-noisette.jpg"
                                        className="d-block w-100" style={{height: "500px", filter: "brightness(50%)"}}
                                        alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75"
                                                style={{fontSize: "60px"}}>Crumble-de-pommes-a-la-noisette</h5>
                                            <p className="p-2 fs-4">Dégustez et appréciez de la qualité.</p>
                                        </div>
                                </div>


                                <div className="carousel-item">
                                    <img src="../../public/image2/vue-face-macarons-aux-framboises-surface-blanche_141793-17743.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Des
                                                Macarons au Framboises</h5>
                                            <p className="p-2 fs-4">Pour l'amour d'un délicieux repas.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../image/plats/Lasagna-verde.jpg"
                                         className="d-block w-100" style={{height: "500px", filter: "brightness(50%)"}}
                                         alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75"
                                                style={{fontSize: "60px"}}>Les Lasagnes Vertes</h5>
                                            <p className="p-2 fs-4">Des saveurs inspirées par les saisons.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../image/plats/Creme-dessert-aux-noix.jpg" className="d-block w-100"
                                        style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Les Crèmes Dessert</h5>
                                            <p className="p-2 fs-4">Où chaque saveur raconte une histoire.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../public/image2/salade-poulet-epicee-mexicaine-assiette-viande-poulet-grillee-savoureuse-selection-legumes_181624-34184.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Les Plats Mexicains</h5>
                                            <p className="p-2 fs-4">Dégustez et appréciez de la qualité.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="../../image/plats/Milk-shake-au-lait-d-amande-banane-et-chocolat.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                        -+    <h5 className="opacity-75" style={{fontSize: "60px"}}>Des Milk-Shake Saveurs
                                                </h5>
                                            <p className="p-2 fs-4">Pour l'amour d'un délicieux repas.</p>
                                        </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="image/plats/Galettes-de-carottes.jpg" className="d-block w-100"
                                         style={{height: "500px", filter: "brightness(50%)"}} alt="..."/>
                                        <div className="carousel-caption d-none d-md-block position-absolute top-50">
                                            <h5 className="opacity-75" style={{fontSize: "60px"}}>Voir les autres
                                                repas</h5>
                                            <Link to="/Recettes" className="btn btn-success btn-lg"
                                            >Cliquez-ici
                                            </Link>
                                        </div>
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button"
                                    data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button"
                                    data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </main>

            </section>

            <div className="container mt-4 mb-3">
                <div className="row column-gap-5 row-gap-5">
                    <div className="col-lg-6">
                        <p className="fs-1 text-success mt-3 text-center hover-element2">Soyez la bienvenue chez-nous</p>
                        <p className="fs-4 pt-4 text-justify ligne1">Le
                            restaurant GreenFood, à la rencontre des herbes, de fécules et des épices d'ici et d'ailleurs, vous
                            invite à faire un voyage culinaire en direction de tous les pays du monde.<br/>Une place
                                d'honneur et de choix est faite aux herbes et aux légumes rares de saison, et une seconde l'est pour les produits laitiers et animaliers.<br/>Dégustez
                                    des plats sains, savoureux, équilibrés et bon marché entre amis, en famille ou en couple,
                                    accompagnés de bons cocktails et finissez le voyage sur un dessert de votre
                                    choix. <br/> Des repas surprenant faits d'amour et de folie vous attendent pour
                                        passer un agréable moment de détente. Faites-vous plaisir !!! (^__^)</p>
                    </div>
                    <div className="col-lg-5 my-auto">
                        <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
                            <div className="carousel-inner">
                                <div className="carousel-item active" data-bs-interval="5000">
                                    <img src="/public/image2/boisson-fraiche-au-citron-vert_144627-12397.avif" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/jus-bleu-dans-verres-tranches-mandarine_114579-26362.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/cocktail-laiteux-verre-tranche-pomme-cerise_114579-2729.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/cocktail-colore-tranche-orange-parapluie-cocktail-paille-verte-noire_140725-10521.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/cocktail-cosmopolite-tranche-citron_144627-23239.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/cocktail-tranches-citron-glacons-menthe_141793-581.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="../../public/image2/daiquiri-savoureux-angle-eleve-glace_23-2149407464.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="../../public/image2/verre-jus-tomate-garni-citron-tomate-cerise-persil_140725-4883.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/vue-laterale-mojito-tranches-menthe-citron-table_141793-5023.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>
                                <div className="carousel-item" data-bs-interval="5000">
                                    <img src="/public/image2/selection-divers-cocktails-table_140725-2909.jpg" className="d-block w-100" style={{height: "350px"}}
                                         alt="..."/>
                                </div>

                            </div>
                            <button className="carousel-control-prev" type="button"
                                    data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button"
                                    data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                        <Link to="/Recettes/#pistache" className="btn btn-success mt-4">
                        Voir-tout
                        </Link>
                    </div>
                </div>
            </div>


            <section className="container-fluid mt-5">
                <main className="row justify-content-evenly">
                    <div className="col-lg-4 col-md-6 bg-secondary-subtle">
                        <p className="fs-1 mt-5 text-center hover-element2">Toute L'Actu De Notre Cuisine</p>
                        <div className="container-fluid mt-5">
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/vue-face-personnes-travaillant-reception_23-2149963916.jpg')", backgroundSize: "cover"}}>
                                <div className="card-header text-white fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-white fs-3">Nos Locaux les Plus Conviviaux</h5>
                                    <p className="card-text text-white mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                        <Link to="Actualites" type="button" className="btn btn-success">Visiter</Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/chef-feminin-plateau-nourriture-main-isole-blanc_70216-4205.avif')", backgroundSize: "cover"}}>
                                <div className="card-header text-black fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-black fs-3">Nos Chefs Les Plus Prestigieux</h5>
                                    <p className="card-text text-black mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#chefs">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/bouquet-fleurs-feuilles-table_1304-4187.jpg')", backgroundSize: "cover"}}>
                                <div className="card-header text-white fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-white fs-3">Nos Evènements</h5>
                                    <p className="card-text text-white mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#Evènements">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/gros-plan-livreur-colis_23-2149095886.jpg')", backgroundSize: "cover"}}>
                                <div className="card-header text-black fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-black fs-3">Nos Services De Livraison</h5>
                                    <p className="card-text text-black mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#Livraison">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/boites-rouges-differentes-reductions_1156-441.jpg')", backgroundSize: "cover"}}>
                                <div className="card-header text-black fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-black fs-3">Nos Réductions</h5>
                                    <p className="card-text text-black mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#Réduction">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image/old-geographical-globe-map-book-260nw-2311165765.webp')", backgroundSize: "cover"}}>
                                <div className="card-header text-white fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-white fs-3">La Belle Histoire du Green</h5>
                                    <p className="card-text text-white mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#Evènements">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image/Logo 4.jpeg')", backgroundSize: "cover"}}>
                                <div className="card-header text-white fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-white fs-3">Nos Menus</h5>
                                    <p className="card-text text-white mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#locaux">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card text-bg-light mb-4 w-100 beauty"
                                 style={{backgroundImage: "url('image2/poignee-main-hommes-affaires_1098-742.jpg')", backgroundSize: "cover"}}>
                                <div className="card-header text-white fs-5">Découvrez Egalement :</div>
                                <div className="card-body">
                                    <h5 className="card-title text-white fs-3">Nos Sponsors</h5>
                                    <p className="card-text text-white mt-3">Some quick example text to build on the
                                        card title and make up the bulk of the card's content.</p>
                                    <Link to="pages/blog/blog.html#locaux">
                                        <button type="button" className="btn btn-success">Visiter</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7 col-md-6 bg-dark-subtle">
                        <p className="fs-1 text-success mt-5 text-center hover-element">Les Plus Populaires Du Moment</p>
                        <div className="container">
                            <div className="row row-gap-4 justify-content-evenly">
                                {
                                    produits.map((item,index)=>{
                                        return(
                                            <div className="col-md-6 col-lg-4 beauty" key={index}>
                                                <Card
                                                   produit={item}
                                                />
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            <div className="row">
                                <div className="card text-bg-light decalle beauty"
                                     style={{backgroundImage: "url('image/plats/Vite-un-menu-d-automne-improvise.jpg')", backgroundSize: "cover"}}>
                                    <div className="card-header text-black fs-5">Découvrez Egalement :</div>
                                    <div className="card-body">
                                        <h5 className="card-title text-black fs-3">Les Bienfaits de notre cuisine</h5>
                                        <p className="card-text text-black mt-3">Some quick example text to build on
                                            the card title and make up the bulk of the card's content.</p>
                                        <Link to='/Blog3'>
                                            <button type="button" className="btn btn-success">Parcourir</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </main>
            </section>

            <div className="container mt-5">
                <div className="row">
                    <p className="fs-1 fw-bold shadow mt-5 p-2 text-center bg-dark-subtle">Notre Local</p>
                    <div className="row column-gap-5 row-gap-5 justify-content-around">
                        <div className="col-md-6 col-lg-7 pt-4">
                            <img src="../../public/image2/salle-restaurant-beaucoup-table_140725-6309.jpg" className="w-100 rounded" style={{height: "325px"}} alt=""/>
                        </div>

                        <div className="col-lg-4 col-md-5">
                            <p className="fs-2 fw-bold text-center text-success">Entrez dans le monde du GREEN</p>
                            <p className="fs-5">Si vous êtes un fin gourmet et que vous aimez goutter à des plats
                                différents, ça tombe bien. Le GREEN vous ouvre ses portes pour vous faire découvrir un
                                restaurant haut en couleur avec de nombreux plats à la carte ainsi que des
                                accompagnements de qualité, pour un moment de tranquilité aux regards éloignés du
                                monde.</p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <p className="fs-1 fw-bold shadow mt-5 p-2 text-center bg-dark-subtle marge">Notre Priorité</p>
                    <div className="row column-gap-5 row-gap-5 justify-content-around mb-5">
                        <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element1"
                             style={{backgroundImage: "url('image/Logo 2.png')", backgroundSize: "cover"}}>
                            <div className="card-body">
                                <h5 className="card-title text-white fs-3">Vous Aidez</h5>
                                <p className="card-text text-white mt-3">Some quick example text to build on the card
                                    title and make up the bulk of the card's content.</p>
                            </div>
                        </div>
                        <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element2"
                             style={{backgroundImage: "url('image/Logo 3.png')", backgroundSize: "cover"}}>
                            <div className="card-body">
                                <h5 className="card-title text-white fs-3">Vous satisfaire</h5>
                                <p className="card-text text-white mt-3">Some quick example text to build on the card
                                    title and make up the bulk of the card's content.</p>
                            </div>
                        </div>
                        <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element3"
                             style={{backgroundImage: "url('../../public/image2/b9bb1c8954d14a0197f7aa350ed2a651.png')", backgroundSize: "cover"}}>
                            <div className="card-body">
                                <h5 className="card-title text-white fs-3">Vous faire plaisir</h5>
                                <p className="card-text text-white mt-3">Some quick example text to build on the card
                                    title and make up the bulk of the card's content.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
