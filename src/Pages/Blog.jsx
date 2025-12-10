import React, {useEffect, useState} from 'react'
import {Link} from "react-router-dom";
import TopPage from "../Component/TopPage.jsx";
import Card3 from "../Component/Card3.jsx";
import {data7} from "../data.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
export default function Blog() {

    const [category, setCategory] = useState('');
    const [produits, setProduits] = useState([]);

    useEffect(() =>{
        let proByCat = data7.filter(item=>item.image.includes(category))
        setProduits(proByCat)
    },[category])


    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage />
            <Loader />
            <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle "
               id="Interviews">Interviews de quelque de nos chefs</p>
            <main className="container">
                <p className="fs-3 fw-semibold mt-2">Présentation et Parcours</p>
                <div className="row">
                    <div className="col-md-4 bg-light-subtle d-flex align-items-center">
                        <img src="../../image/chef6.jpeg" className="img-fluid rounded-start w-100 h-75" alt="..."/>
                    </div>
                    <div className="col-md-8 bg-light-subtle">
                        <h5>Aymeric Laurent KENFACK - 32ans</h5>
                        <p>Ancien chef-commis de partie au restaurant Acquabella d’Aix-en-
                            Provence et désormais chef-Superviseur du restaurant GreenFood, a remporté le 1er prix
                            des professionnels pour sa ‘Déclinaison autour de la betterave, une entrée inventive
                            composée d’un nem de betterave citron vert et pain d’épices rôti, d’un milk-shake de
                            betteraves, crème de vodka et fleur de violette cristallisée, et d’une raviole sphérique
                            de betteraves, chèvre frais et infusion de romarin’. Élève à l’école Briquiny, Aymeric
                            KENFACK a fait ses classes chez Guy Savoy, Jean Cousseau, Émile Jung, Jacques
                            Thorel, Jean-Marc Banzo et Jean-Luc Le Formal. GreenFood.cm est parti à sa
                            rencontre pour vous faire partager sa carrière et son talent reconnu.
                        </p>
                    </div>
                </div>
                <p className="fs-3 fw-semibold mt-2">Expérience de Chef - Interview du chef Aymeric Laurent KENFACK</p>
                <div className="container overflow-y">
                    <p>GreenFood.cm : Avez vous déjà visité notre site internet <Link
                        to="../../index.html">www.Greenfood.com</Link>, si c'était le cas quel jugement portez vous sur
                        ce travail ?
                        <br/>
                            Aymeric KENFACK :
                            Oui, je trouve ce site complémentaire a notre métier, pour exprimer notre passion et la
                            faire partager.
                            <br/>
                                GreenFood.cm : Comment vous est venue l'envie de devenir cuisinier ? <br/>
                                Aymeric KENFACK :
                                Petit, je regardais souvent ma mère et ma grand mère cuisiner. On faisait souvent des
                                repas en famille. Ce qui a instaure une culture du plaisir
                                de la table, de la convivialité et de cuisiné pour ceux que l'on aime. <br/>
                                GreenFood.cm : Comment définiriez-vous votre cuisine ? <br/>
                                Aymeric KENFACK :
                                Un acte d'amour. <br/>
                                GreenFood.cm : Vous êtes-vous inspiré d'un chef ou d'un pays pour vos créations
                                culinaires ? <br/>
                                Aymeric KENFACK :
                                La France est la première source d'inspiration de tout cuisinier! Ensuite j'ai commencé
                                a apprendre mon métier chez un grand de ce monde, Guy
                                Savoy, il m'a pratiquement tout appris pendant les 4 ans ou j'y étais apprentissage puis
                                commis et premier commis. Ensuite, j'ai voyagé au
                                quatre coins de la France dans des 2 et 3 étoiles au Guide Michelin ainsi qu'au Gavroche
                                en Angleterre avant de me décider à retrouver mes origines.
                                <br/>
                                    GreenFood.cm : Votre plus belle rencontre gastronomique à ce jour ? <br/>
                                    Aymeric KENFACK :
                                    Joël Robuchon lors de mes préparations pour les MOF 2007. <br/>
                                    GreenFood.cm : Avez-vous un souvenir particulier en cuisine à confier à nos
                                    internautes ? <br/>
                                    Aymeric KENFACK :
                                    Quand je travaillais chez Guy Savoy, il faisait le marché tous les deux jours a
                                    Rungis (on se levait a 4 h et on faisait continue jusqu'à minuit,
                                    35h???? Quand on aime, on ne compte pas ! ) et préparait les plats pour la nouvelle
                                    carte à son personnelle. On était traité comme des clients!
                                    <br/>
                                        GreenFood.cm : La recette ou réalisation dont vous êtes le plus fier ? <br/>
                                        Aymeric KENFACK :
                                        Croquant de sole en croute de coriandre, émulsion de vitelotte truffée, moelleux
                                        aux cèpes et St Jacques et foie gras poêlés, émulsion fruitée a
                                        l'arabica-cardamone. <br/>
                                        GreenFood.cm : Avec quels produits aimez-vous travailler ?
                                        Aymeric KENFACK :
                                        Les fruits en général et particulièrement la betterave. <br/>
                                        GreenFood.cm : Vos chefs préférés ? <br/>
                                        Aymeric KENFACK :
                                        Tous, on fait parti d'une grande famille! <br/>
                                        GreenFood.cm : Votre type de cuisine préférée ? <br/>
                                        Aymeric KENFACK :
                                        Créative et inventive. <br/>
                                        GreenFood.cm : Plutôt invention ou reprise de recettes traditionnelles ? <br/>
                                        Aymeric KENFACK :
                                        Aujourd'hui, on invente rien, alors on reprend des recettes que l'on remet au
                                        goût du jour. <br/>
                                        GreenFood.cm : Avec la crise, moins de personnes se rendent au restaurant, qu'en
                                        pensez-vous et que comptez-vous
                                        entreprendre ? <br/>
                                        Aymeric KENFACK :
                                        Il faut s'adapter, faire du très bon avec des produits pas trop chers et plus
                                        fréquents dans nos caddie! La véritable qualité d'un cuisinier est de
                                        faire un tout avec un rien. Quant à moi, je « solde » mes prix! <br/>
                                        GreenFood.cm : Parlez-nous du restaurant dans lequel vous travaillez. Quel rang
                                        tenez-vous ? <br/>
                                        Aymeric KENFACK :
                                        C'est un restaurant gastronomique ou la difficulté est de faire admettre au
                                        patron qu'il faut savoir se remettre en question et donner un oeil
                                        nouveaux a son établissement. J'y suis le chef de cuisine et le challenge est de
                                        taille. Aujourd'hui, la salle se remplit de nouveau, et le cahier des
                                        réservations aussi, Objectif atteint? Je crois qu'il faut toujours avancé et ne
                                        pas se reposer sur ses lauriers. Mon objectif du jour est de créer ma
                                        propre entreprise ou la cuisine sera simple, élaborée et bonne, des produits
                                        frais pour ainsi évoluer tout doucement mais sûrement.
                                        <br/>
                                            GreenFood.cm : Que conseillez-vous aux futurs cuisiniers qui se lancent dans
                                            des études de cuisine ?
                                            <br/>
                                                Aymeric KENFACK :
                                                De s'accrocher! De continuer a faire en sorte que ce métier s'ouvre aux
                                                autres et de continuer a donner, du cuisinier, l'image d'un travailleur
                                                moderne et non d'un homme renfermé dans sa cuisine. <br/>
                                                GreenFood.cm : Un restaurant pour vous, c'est quoi ? <br/>
                                                Aymeric KENFACK :
                                                C'est l'oeuvre de toute une vie. <br/>
                                                GreenFood.cm : La place du vin au restaurant ? <br/>
                                                Aymeric KENFACK :
                                                C'est l'image du restaurant, il se bonifie au fil du temps. <br/>
                                                GreenFood.cm : Un mot pour finir ? <br/>
                                                Aymeric KENFACK :
                                                Merci de m'avoir choisi pour votre premier interview, cela me tient à
                                                coeur. Et j'espère que le prochain se déroulera autour d'une table dans
                                                mon
                                                propre restaurant! Bien fraternellement, Aymeric KENFACK</p>
                </div>
            </main>

            <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle">
                Nos Sponsors</p>
            <div className="row row-gap-4 justify-content-around">
                {
                    produits.map((item,index)=>{
                        return(
                            <div className="col-md-6 col-lg-4 beauty2" key={index}>
                                <Card3
                                    produit={item}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle"
               id="Interview">Localisation</p>
            <div className="container-fluid my-5 justify-content-around">
                <div className="row row-gap-4 justify-content-evenly">
                    <div className="col-md-6 col-lg-6">
                        <iframe className="w-100 h-100"
                                src="https://www.youtube.com/embed/TNR1v7buK-c?si=z0YsH8C3-Z62te2b"
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen="">

                        </iframe>
                    </div>
                    <div className="col-md-6 col-lg-5">
                        <iframe className="w-100"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254719.76107517807!2d9.413696686718735!3d4.021160000000011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x106113eb4a87a285%3A0xf667098b95cb0bb8!2sJC%20Lounge%20Bonapriso!5e0!3m2!1sfr!2scm!4v1700910178709!5m2!1sfr!2scm"
                                width="600" height="450" style={{border:"0"}} allowFullScreen="" loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade">

                        </iframe>
                    </div>
                </div>
            </div>

            <p className="text-capitalize fs-1 fw-bold shadow mt-5 p-4 text-center bg-dark-subtle"
               id="Interviewss">Contact</p>
            <div className="container bg-dark col-lg-12 col-md-12 mt-4 mb-5"
                 style={{backgroundImage: "url('../../image/nav.png');background-color: black"}}>
                <h3 className="text-center text-light mb-5 mt-3 pt-5 fst-italic"
                    >CONTACTEZ-NOUS</h3>
                <p className="text-center mb-5"
                   style={{backgroundColor:"gray", color: "white"}}>~ Demande de réservation
                    ~</p>
                <h3 className="text-center text-light">xxxxxxxxx</h3>
                <span>
                <h5 className="text-center text-light">Localisation</h5>
                <p className="text-light opacity-50 text-center">Restaurant GreenFood Bonapriso <br/> rue Dominque Savio <br/> 675750282 / 693959375</p>
                <h5 className="text-center text-light">Heure du Déjeuner</h5>
                <p className="text-light opacity-50 text-center">Lundi à Samedi<br/> 11H00 - 23H00</p>
                <h5 className="text-center text-light">Heure du Diner</h5>
                <p className="text-light opacity-50 text-center">Lundi à Samedi<br/> 15H00 - 23H00</p>
            </span>
            </div>
            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}
