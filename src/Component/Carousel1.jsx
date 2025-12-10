import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.css";
import "../Pages/css/styles.css";
import Reservation from "./../Pages/Reservation.jsx";
import {Link} from "react-router-dom";
export default function Carousel1() {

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
        autoplaySpeed: 1600,
        pauseOnHover: true,
        /*
        nextArrow: <CustomNextArrow />,
        prevArrow: <CustomPrevArrow />,

         */
    };

    return (
        <>
            <div className="slider-container">
                <Slider {...settings}>
                    <div>
                        <img src="../../public/image2/allsorts-fish-minisnack_144627-18084.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/assiette-haute-angle-sushi_23-2148482402.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/assiettes-restauration_23-2148482453.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/buffet-sale-fete-poisson-viande-chips-boulettes-fromage-autres-specialites_78826-2322.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/buffet-sale-fete-poisson-viande-chips-boulettes-fromage-autres-specialites-pour-celebrer-mariages-autres-evenements_78826-2318.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/close-up-bruschettas-fraiches_23-2148482452.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/confiture-petales-rose-faite-maison_82893-6653.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/collations-au-bacon-tapas-espagnoles-traditionnelles_144627-42597.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/crevettes-croustillantes-frites-servies-dans-verres-liqueur-sauce-chili-douce-citron_140725-5795.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/crevettes-kanape-sauce-vue-laterale-salade-mixte_141793-2376.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/goutez-magie-experiences-alimentaires-delicieuses-meilleure-photo-alimentaire-generee-par-ia_1070043-85140.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/oeufs-durs-sautes-sauce-au-tamarin_1150-22285.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-cesar-aux-crevettes-sauce-chili-douce-laitue-fromage_140725-1502.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-cesar-grillee_74190-6914.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-epicee-au-saumon_1339-2816.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-fromage-halloumi-grille-orange-sorciere-tomates-laitue-nourriture-saine_250105-692.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-legumes-frais_1339-5121.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/salade-vitamines-tomates-fraiches-herbes-fromage-feta-graines-lin-menu-dietetique-nutrition-adequat_2829-20061.avif" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/soupe-legumes-citrouille-creme_1220-7280.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/vue-dessus-pita-tartinade-avocat-oeuf-frit-tranches-citron_23-2148749148.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/vue-dessus-sandwichs-du-fromage-creme-fruits_23-2148749119.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                    <div>
                        <img src="../../public/image2/table-pleine-pain-fruits-pot-confiture-dessus_24640-81584.jpg" alt="..." style={{width: "310px", height: "250px", paddingTop: "20px", paddingBottom: "20px"}}/>
                    </div>
                </Slider>
                <Reservation />
            </div>
        </>
    )
}
