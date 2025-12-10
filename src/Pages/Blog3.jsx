import React from 'react'
import {Link} from "react-router-dom";
import TopPage from "../Component/TopPage.jsx";
import Carousel5 from "../Component/Carousel5.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";

export default function Blog3() {
    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage />
            <Loader />
            <div>
                <p className="bg-dark-subtle fs-1 fw-bold text-capitalize shadow text-center mt-5">LES BIENFAITS DE LA
                    CUISINE VERTE</p>
            </div>
            <Carousel5 />
            <div className="container">
                <p className="bg-dark-subtle fs-2 fw-semibold text-capitalize shadow text-center mt-5">Ce qu'il faut
                    savoir sur ce régime</p>
                <p className="fs-5">Le régime végétarien est un régime qui exclut les protéines d'origine animale de
                    l'alimentation pour des raisons éthiques, environnementales ou encore de santé. Bien qu'il existe
                    plusieurs variantes du végétarisme, la viande, le poisson, les fruits de mer et les oeufs sont
                    souvent bannis au profit de protéines végétales telles que le soja, les légumineuses ou encore les
                    céréales.
                    <br/>Mais compte tenu des énormes quantités nutritives de certains de ces aliments, (à l'instar des
                        oeufs par exemple), ils sont souvent associés aux menus végétaliens afin de fournir une plus
                        grande quantité de nutriment à l'organisme.</p>
            </div>
            <div className="container">
                <p className="bg-dark-subtle fs-2 fw-semibold text-capitalize shadow text-center mt-5">Caractéristiques
                    du régime végétalien :</p>
                <p className="fs-5">Comme caractéristiques donc, nous avons :</p>
            </div>

            <div className="container-fluid">
                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>1. Maintenir son cœur et ses artères en bonne
                            santé </p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>L’alimentation végétale est très faible en gras
                            saturés ainsi qu’en cholestérol et permet donc de réduire de façon significative le taux de
                            cholestérol et de triglycérides sanguin, cause importante des maladies cardiaques, de
                            l’hypertension et de diabète. Le docteur Dean Ornish, cardiologue aux États-Unis, a même
                            démontré que l’adoption d’une alimentation végétarienne pauvre en gras pendant un an pouvait
                            renverser l’athérosclérose (la présence de plaques dans les vaisseaux sanguins). Alors que
                            les maladies cardio-vasculaires constituent la première cause de mortalité dans le monde,
                            une alimentation végétale offrirait une meilleure santé cardiaque et une vie plus
                            longue.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>2. Apporter plus de fibres dans son
                            alimentation</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>Les fibres sont contenues exclusivement dans les
                            végétaux. Leur composition chimique fait qu’on ne peut pas les digérer et leurs bienfaits
                            sur la santé sont nombreux. Premièrement, différentes études montrent qu’elles sont
                            protectrices contre le cancer du côlon, deuxièmement elles favorisent la régularité de
                            l’appareil digestif puis, par leur pouvoir rassasiant, elles permettent une maîtrise de
                            l’appétit et du poids. Une alimentation végétale permet de consommer en moyenne 50 % de
                            fibres en plus comparativement à une alimentation omnivore.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>3. Réduire l’épidémie mondiale d’obésité et de
                            diabète</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>Dans le monde, 1 adulte sur 10 est touché par
                            l’obésité. De nombreuses études montrent que l’indice de masse corporelle est moindre chez
                            les individus végétariens ou végétaliens, surtout s’ils ont adopté cette alimentation depuis
                            5 années ou plus. L’explication d’un IMC plus faible pourrait se traduire par une différence
                            en apports de macronutriments (protéines, lipides, glucides) et également à une consommation
                            plus élevée de végétaux et donc de fibres.
                            <br/>Le syndrome métabolique (association de plusieurs dérèglements métaboliques : obésité
                                viscérale, résistance à l’insuline, hypertension, taux élevé de triglycéride et taux bas
                                de cholestérol HDL) touche au Canada 1 personne sur 5 sans nécessairement que cette
                                personne le sache3. Or des études cliniques ont établi qu’un patient atteint du syndrome
                                métabolique avait deux fois et demie plus de chance de développer un diabète par
                                exemple.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color : "blue"}}>4. Réduire les risques de développer des
                            maladies mortelles</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>Une alimentation végétale est très riche en
                            fibres, ce qui constitue une excellente protection contre le cancer colorectal. De plus,
                            certains types de viande transformée comme les charcuteries sont classés comme cancérogènes
                            selon l’organisme mondial de la santé. La consommation de 50 grammes de viande transformée
                            par jour augmenterait le risque de développer un cancer colorectal de 17 %.
                            <br/>Plusieurs études ont également montré que la consommation de produits carnés et de
                                graisses végétales mène à un risque plus accru de développer une perte osseuse chez la
                                femme après la ménopause.
                                <br/>Une étude récente de la Société Américaine de néphrologie (étude des maladies des
                                    reins) explique le lien entre consommation de viande rouge et risque accru
                                    d’insuffisance rénale. Les recommandations sont alors la restriction de la
                                    consommation de protéines animales pour la prise en charge de l’insuffisance rénale
                                    chronique ainsi que le ralentissement de la maladie.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>5. Diversifier son alimentation</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>Changer ses habitudes permet aussi de découvrir
                            une multitude de nouveaux aliments et goûts. Nous sommes souvent cantonnés à notre culture
                            culinaire, à nos traditions sans même penser à sortir des sentiers battus. S’initier à une
                            alimentation végétale, c’est découvrir une multitude de produits méconnus et tester de
                            nouvelles recettes.
                            <br/>Les produits végétariens et végétaliens se développent de plus en plus et c’est une
                                chance, car cela permet l’accès à une multitude de produits. Les restaurants végétariens
                                et végétaliens deviennent populaires pour notre plus grand bonheur.
                                <br/>Attention en revanche à ne pas tomber dans le piège des produits végétaliens
                                    ultras-transformés qui n’ont alors plus aucun intérêt nutritionnel.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>6. Réduire le développement de
                            l’antibiorésistance</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>D’après l’OMS, 50 % de la production
                            d’antibiotiques est destinée aux animaux d’élevage et au Canada ce chiffre est de 80%6. Cet
                            usage rend les bactéries multi résistantes chez les animaux, et celles-ci peuvent contaminer
                            l’homme. Le traitement par antibiotique sera alors inefficace. De plus, en consommant de la
                            chair animale ayant été traitée par antibiotiques, nous consommons aussi une dose résiduelle
                            qui pousse notre organisme à également développer des bactéries résistantes. Il devient
                            alors beaucoup plus difficile de les éliminer.</p>
                    </div>
                </div>

                <div className="container d-flex justify-content-center">
                    <div className="row col-lg-11">
                        <p style={{fontSize: "30px", textAlign: "justify", color: "blue"}}>7. Profiter des bénéfices nutritionnels de
                            l’alimentation végétale</p>
                        <p style={{fontSize: "20px", textAlign: "justify"}}>Selon le projet « Global Burden of disease » de
                            l’Institute for Health Metrics and Evaluation, le plus important facteur de risque
                            alimentaire, qui peut être modifié pour gagner des années de vie en bonne santé, consiste à
                            manger plus végétal.
                            <br/>En effet, on voit de plus en plus dans la littérature qu’un régime végétal est
                                bénéfique, et cela à chaque stade de la vie ! Il est donc aujourd’hui reconnu que les
                                végétaux contiennent tous les nutriments nécessaires à une bonne santé. D’après le Fonds
                                mondial de recherche contre le cancer, un simple changement d’habitudes alimentaires
                                permettrait de prévenir 30 à 40 % des cas de cancers dans le monde, soit autant voire
                                plus que l’arrêt du tabac.
                                <br/>Adieu les préjugés d’antan, tout est une question d’équilibre et de diversité !</p>
                    </div>
                </div>
            </div>

            <div className="container">
                <p className="bg-dark-subtle fs-2 fw-semibold text-capitalize text-center mt-5">PETITE ANNECDOTE :
                    <span className="text-success">  Végétarien / Végétalien / Végan</span></p>
                <p className="fs-5">En rappel, les termes <strong>"Végétarien"</strong> et <strong>"Végétalien"</strong> n'ont pas exactement la même
                    signification.</p>
                <ul>
                    <li><strong>"Un Végétarien"</strong> (dit strict) est une personne qui ne consomme ni viande, ni poisson.</li>
                    <li><strong>"Les Végétaliens"</strong>, eux, ne consomment aucun produit issus de l’exploitation animale (oeufs, lait,
                        miel...), y compris les produits qui peuvent sévèrement causer des dommages aux espèces animales
                        tels que l’huile de palme par exemple.
                    </li>
                    <li>Enfin <strong>les vegan</strong> : plus qu’un mode d’alimentation, c’est un véritable mode de vie. En effet, les
                        vegan excluent toute forme d’exploitation animale de leur vie quotidienne. Pour cela, ils ne
                        portent pas de laine, cuir, soie etc. Comment font-il ? Pour les aider, on leur a créé une
                        sélection proposée : une spéciale vegan "Cosmétiques Vegan" et non-testées sur les animaux
                        (cruelty-free), maroquinerie vegan, vêtements en coton bio... en fait, ce n'est pas si
                        compliqué.
                    </li>
                </ul>
            </div>

            <div className="container my-5">
                <div className="row justify-content-around row-gap-5">
                    <div className="col-md-6 col-lg-6">
                        <p style={{fontSize: "55px", lineHeight: "70px"}}>L’alimentation végétale c’est simple, rapide et
                            délicieux!</p>
                        <p className="fs-4">Composez facilement de délicieux repas végétariens, végétaliens ou végan
                            grâce à toutes les recettes que nous vous proposons ; celles-ci vous permettront de palier
                            "alimentation saine" et "plaisir". Bon appétit ! :)</p>
                        <Link to="/Recettes">
                            <button type="button" className="btn btn-outline-success btn-lg w-50 mt-3">Découvrir Les Recettes
                            </button>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-5">
                        <img src="../../public/image2/salade-epicee-au-saumon_1339-2816.avif"
                             style={{height: "450px", borderRadius: "25px"}} className="w-100" alt=""/>
                    </div>
                </div>
            </div>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
