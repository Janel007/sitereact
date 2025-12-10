import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.css";
import "../Pages/css/styles.css";
import {Link} from "react-router-dom";
import Reservation from "../Pages/Reservation.jsx";
export default function Carousel2() {

   /*
    const CustomNextArrow = (props) => {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: 'block', background: 'green' }}
                onClick={onClick}
            />
        );
    };

    const CustomPrevArrow = (props) => {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: 'block', background: 'green' }}
                onClick={onClick}
            />
        );
    };
    */

    const settings = {
            className: "center",
            centerMode: true,
            infinite: true,
            centerPadding: "60px",
            slidesToShow: 3.283,
            autoplay: true,
            autoplaySpeed: 1200,
            pauseOnHover: true,
            /*
            nextArrow: <CustomNextArrow />,
            prevArrow: <CustomPrevArrow />,

             */
    };

    return (
        <div className="slider-container">
            <Slider {...settings}>
                <div>
                    <img src="../../image/plats2/repas13.jpeg" className="btn" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/240_F_671380047_zduXBsOwAf8yA8cEBRl3HWNoMbTCsUTV.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/1000_F_27579652_tM7V4fZBBw8RLmZo0Bi8WhtO2EosTRFD.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../image/plats2/repas18.jpeg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/assortiment-legumes-grilles-assiette-blanche-mise-au-point-selective-ai-generative_170984-13220.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../image/plats2/repas6.jpeg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/assiette-viande-pommes-terre-souce_144627-24311.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/brochettes-poulet-oignons-dessus-salade_1220-567.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/close-up-caesar-salad-with-chicken-tomato-lettuce-olives-crackers-parmesan-cheese-white-plate-dark-tree-bark_015647.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../image/plats2/Okok2.jpeg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../image/plats2/repas11.jpeg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cote-porc-steak-poulet_74190-592.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/curry-aigre-poisson-tete-serpent-fondue-epicee-jardin-cuisine-thailandaise_1150-26411.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/farfalle-pates-ble-dur-boulettes-viande-filet-poulet-au-four-sauce-tomate-salade-dans-bol_2829-11169.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/foie-boeuf-roti-grille-salade-oignons-tomates_2829-10731.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/fried-chicken-with-grilled-potatoes-eggplants-tomatoes-peppers.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/gros-sandwich-hamburger-burger-boeuf-juteux-fromage-tomate-oignon-rouge-table-bois_2829-19631.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/nouilles-chinoises-aux-legumes_1353-517.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/nourriture-vegetarienne-poisson-boite-epicee_46250-1392.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/pates-italiennes-authentiques_24972-2334.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/pates-penne-sauce-tomate-au-poulet-tomates-table-bois_2829-19744.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/pates-vegetariennes-pour-dejeuner-sain-tomates-fraiches-generees-par-ia_24640-81714.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-champignons-laitue-aneth-concombre-poivron-vue-laterale_141793-12433.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-poulet-epicee-mexicaine-assiette-viande-poulet-grillee-savoureuse-selection-legumes_181624-34184.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/steak-porc-roti-legumes-assiette_1150-45291.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/steak-poulet-grille-legumes-fond-marbre_1150-45265.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-laterale-poulet-bouilli-aux-herbes-feuille-laitue-tranches-carotte_140725-11431.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../image/plats2/repas10.jpeg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-laterale-viande-frite-sauce-fruits-secs-du-riz_141793-4910.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-laterale-ragout-legumes-ragout-aubergine-oignon-vert-tomate-vert-poivron-rouge-plaque_141793-5150.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>

            </Slider>
            <Reservation />
        </div>
    );
}
