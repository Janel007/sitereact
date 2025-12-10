import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.css";
import "../Pages/css/styles.css";
import {Link} from "react-router-dom";
import Reservation from "../Pages/Reservation.jsx";
export default function Carousel3() {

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
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 2,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        cssEase: "linear",
        /*
        nextArrow: <CustomNextArrow />,
        prevArrow: <CustomPrevArrow />,

        */
    };

    return (
        <div className="slider-container">
            <Slider {...settings}>
                <div>
                    <img src="../../public/image2/assortiment-morceaux-gateau_114579-28235.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/biscuits-noel-mandarines-tranches-jouets-noel-dans-boite-sombre-mise-au-point-selective_253362-7175.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/brownies-tour-gateau-au-fromage-framboises_114579-1241.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/creme-glacee-aux-fruits_1057389-34512.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/crepes-aux-fraises-chocolat-decorees-feuilles-menthe_2829-13861.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/delicieuse-glace-rose-nature-morte_23-2150096613.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/dessert-aux-fraises-creme-fouettee-au-chocolat-fraise-table_140725-11006.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/dessert-creme-glacee-bonbons-colores_144627-8366.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/dessert-delicieux-espace-copie_23-2148482400.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/dessert-glace-au-chocolat_144627-8365.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/deux-laits-frappes-au-chocolat-fraise_140725-68.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/gateau-au-chocolat-vue-dessus-pret-etre-servi_23-2148622266.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/gateau-brownie-au-chocolat-boule-creme-glacee_155003-433.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/petit-dejeuner-gaufre-aux-fraises-maison-pour-enfants_53876-129298.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-face-du-dessert-au-chocolat-verre-paille_23-2148603311.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-face-macarons-aux-framboises-surface-blanche_141793-17743.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/vue-laterale-du-cheesecake-gelee-cerise-dessus-plaque-blanche_141793-2955.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>

            </Slider>
            <Reservation />
        </div>
    );
}
