import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.css";
import "../Pages/css/styles.css";
import {Link} from "react-router-dom";
import Reservation from "../Pages/Reservation.jsx";

export default function Carousel4() {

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
        dots: true,
        dotsClass: "slick-dots slick-thumb",
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2000,
        slidesToShow: 2.5,
        slidesToScroll: 1,
        pauseOnHover: true,
        /*
        nextArrow: <CustomNextArrow />,
        prevArrow: <CustomPrevArrow />,

         */
        /*
        customPaging: (i) => (

            <img src={`image-${i + 1}.jpg`} alt={`Slide ${i + 1}`} /> // Utilisation des images comme indicateurs de pagination
        ),

         */
    };

    return (
        <>
            <Slider {...settings}>
                <div>
                    <img src="../../public/image2/cocktail-laiteux-verre-tranche-pomme-cerise_114579-2729.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/verre-jus-tomate-garni-citron-tomate-cerise-persil_140725-4883.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cocktail-cosmopolite-tranche-citron_144627-23239.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/boisson-fraiche-au-citron-vert_144627-12397.avif" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cocktail-colore-tranche-orange-parapluie-cocktail-paille-verte-noire_140725-10521.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cocktail-alcoolise-aperol-au-bar-orange-fond-bois-noir_187166-29929.avif" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cocktail-tranches-citron-glacons-menthe_141793-581.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/daiquiri-savoureux-angle-eleve-glace_23-2149407464.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/cocktail-garni-tranche-orange_141793-643.avif" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/jus-bleu-dans-verres-tranches-mandarine_114579-26362.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/verre-cocktail-fraises-fraises-tranches-citron-vert_140725-4875.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-laterale-rhum-mojito-cocktail-glace-menthe-paille-dans-verre_141793-3665.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/selection-divers-cocktails-table_140725-2909.jpg" alt="..." style={{width: "500px", height: "375px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
            </Slider>
            <Reservation />
        </>
    )
}
